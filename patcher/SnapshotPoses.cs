using System.Numerics;
using ValveResourceFormat;
using ValveResourceFormat.Blocks;
using ValveResourceFormat.Compression;
using ValveResourceFormat.ResourceTypes;

// A skinned point cloud is read against the rest pose of the model its effect runs on. A wearable may be authored in
// another pose than its hero (Broodmother's Undermount Gloom back is turned a quarter): its meshes carry their own
// inverse binds, the cloud does not, so on the hero the sparks hung in the air beside her. Move the points instead.
internal static class SnapshotPoses
{
    internal static Vector3 Rebase(
        Vector3 point,
        string[] bones,
        float[] weights,
        IReadOnlyDictionary<string, Matrix4x4> wearable,
        IReadOnlyDictionary<string, Matrix4x4> host
    )
    {
        var sum = Vector3.Zero;
        var total = 0f;
        for (var i = 0; i < weights.Length; i++)
        {
            if (
                !(weights[i] > 0)
                || !wearable.TryGetValue(bones[i], out var from)
                || !host.TryGetValue(bones[i], out var to)
                || !Matrix4x4.Invert(from, out var inverse)
            )
                continue;
            sum += Vector3.Transform(point, inverse * to) * weights[i];
            total += weights[i];
        }
        return total > 0 ? sum / total : point;
    }

    // Rewrites the file in place; false when its points already fit the hero.
    internal static bool Apply(
        string file,
        IReadOnlyDictionary<string, Matrix4x4> wearable,
        IReadOnlyDictionary<string, Matrix4x4> host
    )
    {
        var bytes = File.ReadAllBytes(file);
        using var resource = new Resource { FileName = file };
        resource.Read(new MemoryStream(bytes));
        if (
            resource.Blocks.OfType<ParticleSnapshot>().SingleOrDefault() is not { } snapshot
            || resource.DataBlock is not BinaryKV3 { Data.Root: var data }
            || !data.TryGetValue("attributes", out var attributes)
        )
            return false;
        var points = snapshot
            .AttributeData.FirstOrDefault(p => p.Key.Name == "position")
            .Value?.Cast<Vector3>()
            .ToArray();
        var skin = snapshot
            .AttributeData.FirstOrDefault(p => p.Key.Name == "skinning")
            .Value?.Cast<ParticleSnapshot.SkinningData>()
            .ToArray();
        var row = attributes.Values.SingleOrDefault(a => a["name"].ToString(null) == "position");
        if (points is null || skin is null || row is null || points.Length != skin.Length)
            return false;
        var moved = points
            .Select((p, i) => Rebase(p, skin[i].JointNames.ToArray(), skin[i].Weights.ToArray(), wearable, host))
            .ToArray();
        if (points.Zip(moved).All(p => Vector3.Distance(p.First, p.Second) < 0.05f))
            return false;
        if (resource.Blocks.Any(b => b.Offset > snapshot.Offset))
            throw new InvalidDataException("Unexpected snapshot layout");
        using var reader = new BinaryReader(new MemoryStream(bytes));
        reader.BaseStream.Position = snapshot.Offset;
        var packed = BlockCompress.GetDecompressedSize(reader);
        var raw = new byte[packed.Size];
        BlockCompress.FastDecompress(packed, reader, raw);
        var start = row["data_offset"].ToInt32(null);
        for (var i = 0; i < moved.Length; i++)
        {
            BitConverter.TryWriteBytes(raw.AsSpan(start + i * 12), moved[i].X);
            BitConverter.TryWriteBytes(raw.AsSpan(start + i * 12 + 4), moved[i].Y);
            BitConverter.TryWriteBytes(raw.AsSpan(start + i * 12 + 8), moved[i].Z);
        }
        // The high bit marks the block as stored uncompressed.
        var output = bytes
            .AsSpan(0, (int)snapshot.Offset)
            .ToArray()
            .Concat(BitConverter.GetBytes((uint)raw.Length | 0x80000000u))
            .Concat(raw)
            .ToArray();
        var table = 8 + BitConverter.ToInt32(output, 8);
        for (var i = 0; i < BitConverter.ToInt32(output, 12); i++)
            if (System.Text.Encoding.ASCII.GetString(output, table + i * 12, 4) == "SNAP")
                BitConverter.TryWriteBytes(output.AsSpan(table + i * 12 + 8), raw.Length + 4);
        BitConverter.TryWriteBytes(output.AsSpan(0), output.Length);
        using (var check = new Resource { FileName = file })
        {
            check.Read(new MemoryStream(output));
            var written = check
                .Blocks.OfType<ParticleSnapshot>()
                .Single()
                .AttributeData.Single(p => p.Key.Name == "position")
                .Value.Cast<Vector3>();
            if (!written.SequenceEqual(moved))
                throw new InvalidDataException("Snapshot round trip failed");
        }
        File.WriteAllBytes(file, output);
        return true;
    }
}
