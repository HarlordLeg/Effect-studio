using System.Globalization;
using System.Text.Json;
using System.Text.RegularExpressions;
using ValveKeyValue;
using ValveResourceFormat;
using ValveResourceFormat.Blocks;
using ValveResourceFormat.ResourceTypes;

internal static class GlobalCosmetics
{
    private sealed record ModelFile(
        string Input,
        string Output,
        string[] Particles,
        int Skin = 0,
        string? Replacements = null
    );

    // KeepAuthored: the effect stands in for the one the value was written for (an arcana's own
    // variant), so a value it already carries wins; only its missing world flag is repaired.
    internal sealed record PointPosition(string Particle, int Point, float[] Position, bool KeepAuthored = false);

    private sealed record ParticleFile(
        string Input,
        string Output,
        string? Original = null,
        string? Effect = null,
        int ControlPoint = 1,
        string[]? AppendChildren = null,
        JsonElement? Binding = null,
        bool RespectEntity = false,
        PointPosition[]? Positions = null
    );

    private sealed record SoundFile(
        string Input,
        string Source,
        string Output,
        string Kind,
        string? Rules = null,
        string? SourceRules = null
    );

    private sealed record Request(
        ModelFile[]? Models = null,
        ParticleFile[]? Particles = null,
        SoundFile[]? Sounds = null
    );

    private static string Semantic(string name)
    {
        var text = Path.GetFileName(name.Replace('\\', '/')).Replace(".vsnd_c", "").Replace(".vsnd", "");
        // Workshop Pirate uses announcer_capn_<event>, unlike <hero>_ann_<event>.
        var pirate = text.IndexOf("announcer_capn_", StringComparison.OrdinalIgnoreCase);
        if (pirate >= 0)
            text = text[(pirate + "announcer_capn_".Length)..];
        else
        {
            foreach (var prefix in new[] { "announcer_killing_spree_announcer_", "announcer_announcer_" })
                if (text.StartsWith(prefix, StringComparison.OrdinalIgnoreCase))
                {
                    text = text[prefix.Length..];
                    break;
                }
            var match = Regex.Match(text, @"^.*?_(?:ann|announcer)_(.+)$", RegexOptions.IgnoreCase);
            text = match.Success
                ? match.Groups[1].Value
                : Regex.Replace(text, @"^announcer_", "", RegexOptions.IgnoreCase);
        }
        text = Regex.Replace(text, @"^ann_[^_]+_", "", RegexOptions.IgnoreCase);
        return Regex.Replace(text, @"_?0*(\d+)$", m =>
            "_" + int.Parse(m.Groups[1].Value, CultureInfo.InvariantCulture)
        );
    }

    internal static void AppendChildren(KVObject data, IEnumerable<string> names)
    {
        var children = data.TryGetValue("m_Children", out var existing) ? existing : KVObject.Array();
        foreach (var name in names)
            if (!children.Values.Any(v => v.TryGetValue("m_ChildRef", out var value) && value.ToString(null) == name))
            {
                var row = KVObject.Collection();
                row["m_ChildRef"] = new KVObject(name) { Flag = KVFlag.Resource };
                children.Add(row);
            }
        data["m_Children"] = children;
    }

    internal static void BindCourier(KVObject data, JsonElement binding, bool respectEntity = false)
    {
        static string Attach(string value) =>
            value switch
            {
                "point_follow" => "PATTACH_POINT_FOLLOW",
                "point" => "PATTACH_POINT",
                "rootbone_follow" => "PATTACH_ROOTBONE_FOLLOW",
                "customorigin" => "PATTACH_ABSORIGIN_FOLLOW",
                "absorigin" => "PATTACH_ABSORIGIN",
                "renderorigin_follow" => "PATTACH_RENDERORIGIN_FOLLOW",
                _ => "PATTACH_ABSORIGIN_FOLLOW",
            };
        static string Text(JsonElement e, string key, string fallback = "") =>
            e.TryGetProperty(key, out var v) ? v.ToString() : fallback;
        if (
            !binding.TryGetProperty("attach_type", out _)
            && !binding.TryGetProperty("control_points", out _)
            && data.TryGetValue("m_controlPointConfigurations", out var authored)
            && authored.Values.Any()
        )
        {
            foreach (var configuration in authored.Values)
                if (configuration.TryGetValue("m_drivers", out var authoredDrivers))
                    foreach (var driver in authoredDrivers.Values)
                        if (
                            !respectEntity
                            && driver.TryGetValue("m_entityName", out var entity)
                            && entity.ToString(null) == "parent"
                        )
                            driver["m_entityName"] = new KVObject("self");
            if (!authored.Values.Any(v => v.TryGetValue("m_name", out var n) && n.ToString(null) == "preview"))
            {
                var previewConfig = KVObject.Collection();
                previewConfig["m_name"] = new KVObject("preview");
                if (authored.Values.First().TryGetValue("m_drivers", out var sourceDrivers))
                    previewConfig["m_drivers"] = sourceDrivers;
                authored.Add(previewConfig);
            }
            return;
        }
        var drivers = KVObject.Array();
        void Driver(int index, JsonElement row)
        {
            var driver = KVObject.Collection();
            driver["m_iControlPoint"] = new KVObject(index);
            driver["m_iAttachType"] = new KVObject(Attach(Text(row, "attach_type", "absorigin_follow")));
            driver["m_entityName"] = new KVObject(
                respectEntity ? Text(row, "attach_entity", Text(binding, "attach_entity", "self")) : "self"
            );
            var attachment = Text(row, "attachment");
            if (attachment.Length > 0)
                driver["m_attachmentName"] = new KVObject(attachment);
            drivers.Add(driver);
        }
        var points = binding.TryGetProperty("control_points", out var cp) ? cp : default;
        if (
            points.ValueKind != JsonValueKind.Object
            || !points.EnumerateObject().Any(p => Text(p.Value, "control_point_index", p.Name) == "0")
        )
            Driver(0, binding);
        if (points.ValueKind == JsonValueKind.Object)
            foreach (var point in points.EnumerateObject())
                Driver(
                    int.Parse(Text(point.Value, "control_point_index", point.Name), CultureInfo.InvariantCulture),
                    point.Value
                );
        var configs = data.TryGetValue("m_controlPointConfigurations", out var current) ? current : KVObject.Array();
        var preview = configs.Values.FirstOrDefault(v =>
            v.TryGetValue("m_name", out var name) && name.ToString(null) == "preview"
        );
        // Native wearable previews contain attachment CPs and constant inputs.
        // Economy bindings may only describe CP0; preserve authored drivers and
        // their offsets, using schema entries for missing and differently placed points.
        var authoredPreview = preview ?? configs.Values.FirstOrDefault();
        if (
            respectEntity
            && authoredPreview is not null
            && authoredPreview.TryGetValue("m_drivers", out var nativeDrivers)
        )
        {
            static int Index(KVObject driver) =>
                driver.TryGetValue("m_iControlPoint", out var pointValue) ? pointValue.ToInt32(null) : 0;
            var merged = nativeDrivers.Values.ToList();
            var occupied = merged.Select(Index).ToHashSet();
            foreach (var driver in drivers.Values)
            {
                if (occupied.Add(Index(driver)))
                {
                    merged.Add(driver);
                    continue;
                }
                // items_game says where the game attaches an item's effect, as the viewer also reads it. An effect
                // that looks through everything the hero wears names its points itself.
                if (!driver.TryGetValue("m_attachmentName", out var wanted))
                    continue;
                var at = merged.FindIndex(m => Index(m) == Index(driver));
                static string Of(KVObject row, string key, string fallback) =>
                    row.TryGetValue(key, out var v) ? v.ToString(CultureInfo.InvariantCulture) : fallback;
                var entity = Of(merged[at], "m_entityName", "self");
                if (entity == "self_with_wearables")
                    continue;
                if (
                    string.Equals(
                        Of(merged[at], "m_attachmentName", ""),
                        wanted.ToString(CultureInfo.InvariantCulture),
                        StringComparison.OrdinalIgnoreCase
                    )
                )
                    merged[at]["m_entityName"] = driver["m_entityName"];
                else
                    merged[at] = driver;
            }
            drivers = KVObject.Array(merged);
        }
        if (preview is null)
        {
            preview = KVObject.Collection();
            preview["m_name"] = new KVObject("preview");
            configs.Add(preview);
        }
        preview["m_drivers"] = drivers;
        data["m_controlPointConfigurations"] = configs;
    }

    internal static void SetPositions(KVObject data, IEnumerable<PointPosition> positions)
    {
        var overrides = positions.ToArray();
        if (
            overrides.Any(p =>
                p.Point < 0 || p.Point > 63 || p.Position.Length != 3 || p.Position.Any(v => !float.IsFinite(v))
            )
            || overrides.Select(p => p.Point).Distinct().Count() != overrides.Length
        )
            throw new InvalidDataException("Invalid constant control points");
        var ops = data.TryGetValue("m_PreEmissionOperators", out var old) ? old.Values.ToList() : new List<KVObject>();
        foreach (var p in overrides.Reverse())
        {
            bool Sets(KVObject o) =>
                o.TryGetValue("_class", out var c)
                && c.ToString(null) == "C_OP_SetSingleControlPointPosition"
                && (!o.TryGetValue("m_nCP1", out var cp) ? 0 : cp.ToInt32(null)) == p.Point;
            if (p.KeepAuthored && ops.FirstOrDefault(Sets) is { } authored)
            {
                authored["m_bUseWorldLocation"] = new KVObject(true);
                continue;
            }
            ops.RemoveAll(Sets);
            var row = KVObject.Collection();
            row["_class"] = new KVObject("C_OP_SetSingleControlPointPosition");
            row["m_nCP1"] = new KVObject(p.Point);
            row["m_vecCP1Pos"] = KVObject.Array(p.Position.Select(v => new KVObject(v)));
            row["m_bUseWorldLocation"] = new KVObject(true);
            row["m_bSetOnce"] = new KVObject(false);
            ops.Insert(0, row);
        }
        data["m_PreEmissionOperators"] = KVObject.Array(ops);
    }

    private static IEnumerable<string> SoundNames(KVObject value)
    {
        if (value.IsCollection)
        {
            foreach (var pair in value)
            foreach (var s in SoundNames(pair.Value))
                yield return s;
        }
        else if (value.IsArray)
        {
            foreach (var child in value.Values)
            foreach (var s in SoundNames(child))
                yield return s;
        }
        else if (value.ValueType == KVValueType.String)
        {
            var s = value.ToString(CultureInfo.InvariantCulture);
            if (s.EndsWith(".vsnd") || s.EndsWith(".vsnd_c"))
                yield return s;
        }
    }

    // Response group names spell out the game event, e.g.
    // announcer_dlc_x_killing_spree_CustomIsKillMessageIsFourSpreeIsPlayerTeam_Dire.
    // Which voice pack is worn is not part of the event; a random chance or an
    // unnamed extra condition ('%') makes the group a rare variation of it.
    internal static (string Concept, bool Rare) ResponseConcept(string group)
    {
        var start = Regex.Match(group, @"_(?=Custom|HeroDeath|Followup)");
        var text = start.Success ? group[(start.Index + 1)..] : group;
        var rare = text.Contains('%');
        text = Regex.Replace(text, @"Chance_\d+%|%", "");
        var parts = Regex
            .Split(text, @"(?=Is[A-Z0-9])")
            .Where(p => p.Length > 0 && !Regex.IsMatch(p, @"^IsAnnouncer\w*Voice_"))
            .Distinct(StringComparer.Ordinal)
            .Order(StringComparer.Ordinal);
        return (string.Join("|", parts), rare);
    }

    // The game's own response rules say which line answers which event. Packs
    // name their files freely (quintkill, capn_killing_plundered, spree_07), so
    // these rules are the authority and file names are only the fallback.
    internal static Dictionary<string, KVObject> RuleMatches(
        KVObject target,
        KVObject source,
        KVObject rules,
        KVObject sourceRules
    )
    {
        static IEnumerable<(string Concept, bool Rare, string[] Lines)> Groups(KVObject root, KVObject bank)
        {
            var keys = bank.Keys.ToDictionary(k => k, StringComparer.OrdinalIgnoreCase);
            if (!root.TryGetValue("m_ResponseGroups", out var groups))
                yield break;
            foreach (var group in groups.Values)
            {
                if (!group.TryGetValue("m_responses", out var responses) || !responses.IsArray)
                    continue;
                var lines = responses
                    .Values.Where(x => x.ContainsKey("m_value"))
                    .Select(x => keys.GetValueOrDefault(x["m_value"].ToString(null) ?? ""))
                    .OfType<string>()
                    .Where(k => bank[k].IsCollection && bank[k].Keys.Any(f => f.StartsWith("vsnd_files")))
                    .ToArray();
                if (lines.Length == 0)
                    continue;
                var (concept, rare) = ResponseConcept(group["m_name"].ToString(null) ?? "");
                yield return (concept, rare, lines);
            }
        }
        var lines = new Dictionary<string, string[]>(StringComparer.Ordinal);
        foreach (var group in Groups(sourceRules, source).OrderBy(g => g.Rare))
            lines.TryAdd(group.Concept, group.Lines);
        var result = new Dictionary<string, KVObject>(StringComparer.Ordinal);
        foreach (var group in Groups(rules, target).Where(g => !g.Rare))
            if (lines.TryGetValue(group.Concept, out var match))
                for (var i = 0; i < group.Lines.Length; i++)
                    result.TryAdd(group.Lines[i], source[match[i % match.Length]]);
        return result;
    }

    internal static int MapSounds(KVObject target, KVObject source) => MapSoundEvents(target, source, null).Count;

    internal static HashSet<string> MapSoundEvents(
        KVObject target,
        KVObject source,
        Dictionary<string, KVObject>? ruled
    )
    {
        var exact = new Dictionary<string, List<KVObject>>(StringComparer.OrdinalIgnoreCase);
        var groups = new Dictionary<string, List<KVObject>>(StringComparer.OrdinalIgnoreCase);
        static string Alias(string name) =>
            Regex.Replace(name, @"^kill_(1stblood|ownage)(?=_|$)", "$1", RegexOptions.IgnoreCase);
        static string Group(string name) => Regex.Replace(name, @"_\d+$", "");
        static void Add(Dictionary<string, List<KVObject>> index, string name, KVObject value)
        {
            if (!index.TryGetValue(name, out var list))
                index[name] = list = new();
            if (!list.Contains(value))
                list.Add(value);
        }
        foreach (var (key, value) in source)
        {
            if (!value.IsCollection)
                continue;
            foreach (var name in SoundNames(value).Select(Semantic).Append(Semantic(key)).Select(Alias).Distinct())
            {
                Add(exact, name, value);
                Add(groups, Group(name), value);
            }
        }
        var mapped = new HashSet<string>(StringComparer.Ordinal);
        foreach (var key in target.Keys.ToArray())
        {
            if (!target[key].IsCollection)
                continue;
            var names = SoundNames(target[key])
                .Select(Semantic)
                .Prepend(Semantic(key))
                .Select(Alias)
                .Distinct()
                .ToArray();
            var match = names.Select(n => exact.GetValueOrDefault(n)).FirstOrDefault(v => v is { Count: > 0 });
            // The default bank often has an unnumbered event, while DLC lines
            // append _01/_02. Match the complete event first so countdown 10
            // can never be confused with countdown 5 or another lane/team.
            match ??= names.Select(n => groups.GetValueOrDefault(n)).FirstOrDefault(v => v is { Count: > 0 });
            match ??= names.Select(n => groups.GetValueOrDefault(Group(n))).FirstOrDefault(v => v is { Count: > 0 });
            // GLaDOS calls her introductory lines 'prelim', not 'welcome'.
            if (match is null && names.Any(n => Group(n) == "welcome"))
                match = groups.GetValueOrDefault("prelim");
            var line = ruled?.GetValueOrDefault(key);
            if (match is null && line is null)
                continue;
            var number = Regex.Match(names.First(), @"_(\d+)$");
            var index = number.Success
                ? Math.Max(0, int.Parse(number.Groups[1].Value, CultureInfo.InvariantCulture) - 1)
                : 0;
            var fields = (line ?? match![index % match.Count])
                .Where(p => p.Key.StartsWith("vsnd_", StringComparison.Ordinal))
                .ToArray();
            if (fields.Length == 0)
                continue;
            foreach (var old in target[key].Keys.Where(k => k.StartsWith("vsnd_", StringComparison.Ordinal)).ToArray())
                target[key].Remove(old);
            foreach (var field in fields)
                target[key][field.Key] = field.Value;
            mapped.Add(key);
        }
        return mapped;
    }

    private static KVObject ReadRules(string file)
    {
        using var resource = new Resource { FileName = file };
        resource.Read(file);
        return resource.DataBlock is BinaryKV3 data
            ? data.Data.Root
            : throw new InvalidDataException("Unsupported announcer response rules");
    }

    internal static int CosmeticSkin(KVObject? groups, int skin)
    {
        if (skin <= 0)
            return skin;
        if (groups is not null && !groups.IsArray)
            throw new InvalidDataException("Invalid cosmetic material group table");

        // Some styles select a separate model with baked materials and no
        // switchable groups (for example, Eimer Hillburrow's final style).
        if (groups is null || groups.Count <= 1)
            return 0;

        var values = groups.Values.ToArray();
        var name = skin.ToString(CultureInfo.InvariantCulture);
        for (var i = 0; i < values.Length; i++)
            if (values[i].TryGetValue("m_name", out var groupName) && groupName.ToString(null) == name)
                return i;
        if (skin < values.Length)
            return skin;
        throw new InvalidDataException("Courier material group missing: " + skin + "; available: " + values.Length);
    }

    private static void Reference(Resource resource, string name)
    {
        if (resource.ExternalReferences is not { } refs)
            return;
        if (!refs.ResourceRefInfoList.Any(r => r.Name == name))
            refs.ResourceRefInfoList.Add(
                new ResourceExtRefList.ResourceReferenceInfo { Name = name, Id = Program.ComputeResourceId(name) }
            );
    }

    public static void Run(string manifest)
    {
        var request = JsonSerializer.Deserialize<Request>(
            File.ReadAllText(manifest),
            new JsonSerializerOptions { PropertyNameCaseInsensitive = true }
        ) ?? throw new InvalidDataException("Empty cosmetics request");
        var matched = 0;
        var unmatched = new List<string>();
        var warnings = new List<string>();
        foreach (var model in request.Models ?? [])
        {
            var args = new List<string> { "--input", model.Input, "--output", model.Output, "--no-backup" };
            if (model.Particles.Length == 0)
                args.Add("--model-only");
            foreach (var particle in model.Particles)
            {
                args.Add("--particle");
                args.Add(particle);
            }
            if (model.Skin > 0)
            {
                using var input = new Resource { FileName = model.Input };
                input.Read(model.Input);
                if (input.DataBlock is not Model donor)
                    throw new InvalidDataException("Expected cosmetic model");
                donor.Data.TryGetValue("m_materialGroups", out var groups);
                var skin = CosmeticSkin(groups, model.Skin);
                if (skin == 0 && groups?.Count == 1)
                    warnings.Add(
                        "У модели один вариант материала: использован встроенный материал вместо skin " + model.Skin
                    );
                if (skin > 0)
                {
                    args.Add("--skin");
                    args.Add(skin.ToString(CultureInfo.InvariantCulture));
                }
            }
            if (model.Replacements is not null)
            {
                args.Add("--particle-replacements");
                args.Add(model.Replacements);
            }
            if (Program.Main(args.ToArray()) != 0)
                throw new InvalidDataException("Cosmetic model patch failed: " + model.Input);
        }
        foreach (var file in request.Particles ?? [])
        {
            var bytes = File.ReadAllBytes(file.Input);
            using var resource = new Resource { FileName = file.Input };
            resource.Read(file.Input);
            if (resource.DataBlock is not ParticleSystem particle)
                throw new InvalidDataException("Not a particle: " + file.Input);
            if (file.Original is not null && file.Effect is not null)
            {
                foreach (var key in particle.Data.Keys.ToArray())
                    particle.Data.Remove(key);
                resource.ExternalReferences?.ResourceRefInfoList.Clear();
                particle.Data["_class"] = new KVObject("CParticleSystemDefinition");
                particle.Data["m_nBehaviorVersion"] = new KVObject(12);
                var config = KVObject.Collection();
                config["m_name"] = new KVObject("preview");
                var configs = KVObject.Array();
                configs.Add(config);
                particle.Data["m_controlPointConfigurations"] = configs;
                var children = KVObject.Array();
                foreach (var name in new[] { file.Effect, file.Original })
                {
                    var row = KVObject.Collection();
                    row["m_ChildRef"] = new KVObject(name) { Flag = KVFlag.Resource };
                    children.Add(row);
                    Reference(resource, name);
                }
                particle.Data["m_Children"] = children;
            }
            else if (particle.Data.TryGetValue("m_ForceGenerators", out var forces))
                foreach (var force in forces.Values)
                {
                    if (
                        force.TryGetValue("_class", out var kind)
                        && kind.ToString(null) == "C_OP_AttractToControlPoint"
                    )
                        force["m_nControlPointNumber"] = new KVObject(file.ControlPoint);
                }
            if (file.AppendChildren is not null)
            {
                AppendChildren(particle.Data, file.AppendChildren);
                foreach (var name in file.AppendChildren)
                    Reference(resource, name);
            }
            if (file.Binding is { } binding)
                BindCourier(particle.Data, binding, file.RespectEntity);
            if (file.Positions is { Length: > 0 })
                SetPositions(particle.Data, file.Positions);
            var changed = new HashSet<object>();
            if (
                (file.AppendChildren is not null || file.Original is not null)
                && resource.ExternalReferences is not null
            )
                changed.Add(resource.ExternalReferences);
            if (file.Original is not null && resource.ExternalReferences is not null)
                changed.Add(resource.ExternalReferences);
            using var output = File.Create(file.Output);
            Program.SerializePatchedResource(resource, bytes, output, true, changed, preserveMetadata: true);
        }
        foreach (var file in request.Sounds ?? [])
        {
            using var target = new Resource { FileName = file.Input };
            target.Read(file.Input);
            using var source = new Resource { FileName = file.Source };
            source.Read(file.Source);
            if (target.DataBlock is not BinaryKV3 targetBank || source.DataBlock is not BinaryKV3 sourceBank)
                throw new InvalidDataException("Unsupported announcer bank");
            var ruled =
                file.Rules is not null && file.SourceRules is not null
                    ? RuleMatches(
                        targetBank.Data.Root,
                        sourceBank.Data.Root,
                        ReadRules(file.Rules),
                        ReadRules(file.SourceRules)
                    )
                    : null;
            var mapped = MapSoundEvents(targetBank.Data.Root, sourceBank.Data.Root, ruled);
            if (mapped.Count == 0)
                throw new InvalidDataException("No matching announcer events; refusing an unchanged voice pack");
            matched += mapped.Count;
            // Some packs have no line for an event at all (Nature's Prophet never
            // recorded a double kill). The standard line stays there and the user
            // is told, instead of losing the whole pack.
            var remaining = targetBank
                .Data.Root.Where(p => !mapped.Contains(p.Key) && SoundNames(p.Value).Any())
                .Select(p => p.Key)
                .ToArray();
            unmatched.AddRange(remaining);
            foreach (var (key, value) in sourceBank.Data.Root)
                if (!targetBank.Data.Root.ContainsKey(key))
                    targetBank.Data.Root[key] = value;
            PersonaVoices.Write(target, file.Input, file.Output);
        }
        Console.WriteLine(
            JsonSerializer.Serialize(
                new
                {
                    matchedSoundEvents = matched,
                    unmatchedSoundEvents = unmatched,
                    warnings = warnings,
                }
            )
        );
    }
}
