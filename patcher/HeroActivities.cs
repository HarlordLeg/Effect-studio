using System.Globalization;
using System.Text.Json;
using ValveKeyValue;
using ValveResourceFormat;
using ValveResourceFormat.Blocks;
using ValveResourceFormat.ResourceTypes;

internal static class HeroActivities
{
    private sealed record Trail(string Input, string Output);

    private sealed record Request(
        string Input,
        string Output,
        string[] Modifiers,
        Trail[]? Trails = null
    );

    private static string Text(KVObject value, string key) => value[key].ToString(CultureInfo.InvariantCulture);

    private static KVObject Array(IEnumerable<KVObject> values)
    {
        var result = KVObject.Array();
        foreach (var value in values)
            result.Add(value);
        return result;
    }

    // Compile the equipped-item modifiers into sequence selection, leaving all
    // animation tracks, bone transforms, fetch indices, layers and weights intact.
    internal static int Bake(KVObject root, IReadOnlySet<string> modifiers, string arrayKey = "m_localS1SeqDescArray")
    {
        if (!root.TryGetValue(arrayKey, out var sequences) || !sequences.IsArray)
            throw new InvalidDataException("Hero has no embedded sequence descriptors");
        var rows = sequences.Values.ToArray();
        var promoted = new Dictionary<string, List<HashSet<string>>>();
        var selected = new HashSet<KVObject>();
        var found = new HashSet<string>();
        foreach (var sequence in rows)
        {
            var activities = sequence["m_activityArray"].Values.ToArray();
            if (!activities.Any(a => modifiers.Contains(Text(a, "m_name"))))
                continue;
            found.UnionWith(activities.Select(a => Text(a, "m_name")).Where(modifiers.Contains));
            var remaining = activities.Where(a => !modifiers.Contains(Text(a, "m_name"))).ToArray();
            var required = remaining
                .Select(a => Text(a, "m_name"))
                .Where(n => !n.StartsWith("ACT_", StringComparison.Ordinal))
                .ToHashSet();
            foreach (
                var activity in remaining.Where(a => Text(a, "m_name").StartsWith("ACT_", StringComparison.Ordinal))
            )
            {
                var name = Text(activity, "m_name");
                if (!promoted.TryGetValue(name, out var signatures))
                    promoted[name] = signatures = [];
                signatures.Add(required);
            }
            sequence["m_activityArray"] = Array(remaining);
            selected.Add(sequence);
        }
        if (!found.SetEquals(modifiers))
            throw new InvalidDataException(
                "Requested hero activity modifiers were not found: " + string.Join(", ", modifiers.Except(found))
            );
        // Do not leave ordinary sequences in the same weighted selection pool.
        // Keep unrelated modifiers (injured, haste, other equipped cosmetics).
        foreach (var sequence in rows.Where(s => !selected.Contains(s)))
        {
            var activities = sequence["m_activityArray"].Values.ToArray();
            var required = activities
                .Select(a => Text(a, "m_name"))
                .Where(n => !n.StartsWith("ACT_", StringComparison.Ordinal))
                .ToHashSet();
            sequence["m_activityArray"] = Array(
                activities.Where(a =>
                    !promoted.TryGetValue(Text(a, "m_name"), out var signatures)
                    || !signatures.Any(s => s.SetEquals(required))
                )
            );
        }
        return selected.Count;
    }

    private static KVObject ActivityData(Block block) =>
        block is KeyValuesOrNTRO kv ? kv.Data
        : block is BinaryKV3 binary ? binary.Data.Root
        : throw new InvalidDataException("Unsupported activity block: " + block.Type);

    // Snapshot everything except the activity labels that this operation edits.
    private static string Payload(Block block, string arrayKey)
    {
        var rows = ActivityData(block)[arrayKey].Values.ToArray();
        var labels = rows.Select(r => r["m_activityArray"]).ToArray();
        try
        {
            foreach (var row in rows)
                row["m_activityArray"] = KVObject.Array();
            return block.ToString()!;
        }
        finally
        {
            for (var i = 0; i < rows.Length; i++)
                rows[i]["m_activityArray"] = labels[i];
        }
    }

    // The labels are edited in the installed game's own model. A stored copy of
    // the animations would go stale with the next game update.
    private static void Select(Request request, string expectedModel, IReadOnlySet<string> modifiers)
    {
        var bytes = File.ReadAllBytes(request.Input);
        using var resource = new Resource { FileName = request.Input };
        resource.Read(request.Input);
        if (resource.DataBlock is not Model model || Text(model.Data, "m_name") != expectedModel)
            throw new InvalidDataException("Expected hero model: " + expectedModel);
        var payloads = new Dictionary<object, byte[]>();
        var snapshots = new Dictionary<string, string>();
        var expected = new Dictionary<string, string>();
        foreach (var (type, key) in new[] { ("ASEQ", "m_localS1SeqDescArray"), ("ANIM", "m_animArray") })
        {
            var block = resource.Blocks.Single(b => b.Type.ToString() == type);
            var data = ActivityData(block);
            snapshots[type] = Payload(block, key);
            Bake(data, modifiers, key);
            var binary = new BinaryKV3(block.Type)
            {
                Resource = resource,
                Offset = block.Offset,
                Size = block.Size,
            };
            using (var reader = new BinaryReader(new MemoryStream(bytes)))
            {
                reader.BaseStream.Position = block.Offset;
                binary.Read(reader);
            }
            Bake(binary.Data.Root, modifiers, key);
            // The game rejects the single Zstd frame of the default writer
            // ("Bad KV3 data ... Decompression failure") and shows ERROR.
            payloads[block] = HeroActivityRules.SerializeActivity(binary, bytes[(int)block.Offset]);
            expected[type] = block.ToString()!;
        }
        using (var output = File.Create(request.Output))
            Program.SerializePatchedResource(
                resource,
                bytes,
                output,
                false,
                preserveMetadata: true,
                rawBlocks: payloads
            );
        using var check = new Resource { FileName = request.Output };
        check.Read(request.Output);
        var written = File.ReadAllBytes(request.Output);
        for (var i = 0; i < resource.Blocks.Count; i++)
        {
            var before = resource.Blocks[i];
            var after = check.Blocks[i];
            var type = before.Type.ToString();
            if (before.Type != after.Type)
                throw new InvalidDataException("Hero block order changed");
            if (snapshots.TryGetValue(type, out var snapshot))
            {
                var key = type == "ASEQ" ? "m_localS1SeqDescArray" : "m_animArray";
                if (expected[type] != after.ToString())
                    throw new InvalidDataException("Hero activity serialization mismatch: " + type);
                if (snapshot != Payload(after, key))
                    throw new InvalidDataException("Hero animation payload changed: " + type);
            }
            else if (
                before.Size != after.Size
                || !bytes
                    .AsSpan((int)before.Offset, (int)before.Size)
                    .SequenceEqual(written.AsSpan((int)after.Offset, (int)after.Size))
            )
                throw new InvalidDataException("Hero payload changed: " + type);
        }
        Console.WriteLine("[OK] Activities selected ("
                + string.Join(", ", modifiers)
                + "); animation tracks, geometry and skeleton preserved");
    }

    public static void Run(string manifest)
    {
        var request = JsonSerializer.Deserialize<Request>(
            File.ReadAllText(manifest),
            new JsonSerializerOptions { PropertyNameCaseInsensitive = true }
        ) ?? throw new InvalidDataException("Empty hero activity request");
        var modifiers = request.Modifiers.ToHashSet(StringComparer.Ordinal);
        if (modifiers.SetEquals(new[] { "darkclaw" }))
        {
            Select(request, "models/heroes/dazzle/dazzle.vmdl", modifiers);
            return;
        }
        if (modifiers.Count == 0 || modifiers.Any(m => m is not ("basher" or "offhand_basher")))
            throw new InvalidDataException("Unsupported hero activity modifier");
        Select(request, "models/heroes/antimage/antimage.vmdl", modifiers);
        foreach (var trail in request.Trails ?? [])
        {
            using var particle = new Resource { FileName = trail.Input };
            particle.Read(trail.Input);
            if (particle.DataBlock is not ParticleSystem system)
                throw new InvalidDataException("Expected default blade particle");
            system.Data["m_nMaxParticles"] = new KVObject(0);
            system.Data["m_Children"] = KVObject.Array();
            system.Data["m_Emitters"] = KVObject.Array();
            using var stream = File.Create(trail.Output);
            Program.SerializePatchedResource(
                particle,
                File.ReadAllBytes(trail.Input),
                stream,
                true,
                preserveMetadata: true
            );
        }
    }
}
