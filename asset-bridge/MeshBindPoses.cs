using System.Buffers.Binary;
using System.Globalization;
using System.Text.Json.Nodes;
using ValveKeyValue;
using ValveResourceFormat;
using ValveResourceFormat.ResourceTypes;

// Every mesh stores the bind pose it was skinned with, and the game uses that
// one. The GLB exporter writes the model's bind pose for all meshes instead. The
// two differ when a wearable was merged into a hero with another root height
// (the Spectre Arcana head hung 35 units too low).
internal static class MeshBindPoses
{
    private const float Scale = 0.0254f;

    // Source keeps three rows of four; glTF wants columns, Y up and metres on
    // the vertex side, while the joint keeps Source axes.
    internal static float[] ToGltf(float[] pose) =>
        [
            pose[1], pose[5], pose[9], 0,
            pose[2], pose[6], pose[10], 0,
            pose[0], pose[4], pose[8], 0,
            pose[3] * Scale, pose[7] * Scale, pose[11] * Scale, 1,
        ];

    internal static int Restore(Resource resource, string target)
    {
        if (resource.DataBlock is not Model model)
            return 0;
        var poses = new Dictionary<string, Dictionary<string, float[]>>(StringComparer.Ordinal);
        foreach (var (mesh, _, name) in model.GetEmbeddedMeshes())
            poses[name] = Poses(mesh.Data);
        var bytes = File.ReadAllBytes(target);
        var changed = Rewrite(bytes, poses);
        if (changed > 0)
            File.WriteAllBytes(target, bytes);
        return changed;
    }

    private static Dictionary<string, float[]> Poses(KVObject mesh)
    {
        var result = new Dictionary<string, float[]>(StringComparer.OrdinalIgnoreCase);
        if (!mesh.TryGetValue("m_skeleton", out var skeleton) || !skeleton.TryGetValue("m_bones", out var bones))
            return result;
        foreach (var bone in bones.Values)
        {
            if (!bone.TryGetValue("m_boneName", out var name) || !bone.TryGetValue("m_invBindPose", out var pose))
                continue;
            var values = Flatten(pose).ToArray();
            if (values.Length == 12)
                result[name.ToString(CultureInfo.InvariantCulture)] = values;
        }
        return result;
    }

    private static IEnumerable<float> Flatten(KVObject value) =>
        value.Count > 0 ? value.Values.SelectMany(Flatten) : [value.ToSingle(CultureInfo.InvariantCulture)];

    internal static int Rewrite(byte[] glb, Dictionary<string, Dictionary<string, float[]>> poses)
    {
        var length = checked((int)BinaryPrimitives.ReadUInt32LittleEndian(glb.AsSpan(12)));
        var json = JsonNode.Parse(glb.AsSpan(20, length))!.AsObject();
        if (json["skins"] is not JsonArray skins || json["nodes"] is not JsonArray nodes)
            return 0;
        var binary = 28 + length;
        // A table used by two meshes cannot follow both of them.
        var users = nodes.OfType<JsonObject>()
            .Where(node => node["mesh"] is not null && node["skin"] is not null)
            .GroupBy(node => (int?)skins[(int)node["skin"]!]!["inverseBindMatrices"] ?? -1)
            .Where(group => group.Key >= 0 && group.Count() == 1)
            .Select(group => (Accessor: group.Key, Node: group.Single()));
        var changed = 0;
        foreach (var (index, node) in users)
        {
            var mesh = (string?)json["meshes"]![(int)node["mesh"]!]!["name"] ?? "";
            var own = poses.FirstOrDefault(row => mesh.EndsWith("." + row.Key, StringComparison.Ordinal)).Value;
            if (own is null)
                continue;
            var accessor = json["accessors"]![index]!;
            if (accessor["bufferView"] is null || accessor["sparse"] is not null)
                continue;
            var view = json["bufferViews"]![(int)accessor["bufferView"]!]!;
            var stride = (int?)view["byteStride"] ?? 64;
            var start = binary + ((int?)view["byteOffset"] ?? 0) + ((int?)accessor["byteOffset"] ?? 0);
            var joints = skins[(int)node["skin"]!]!["joints"]!.AsArray();
            var moved = false;
            for (var i = 0; i < joints.Count; i++)
            {
                var bone = (string?)nodes[(int)joints[i]!]!["name"];
                if (bone is null || !own.TryGetValue(bone, out var pose))
                    continue;
                var matrix = ToGltf(pose);
                var at = glb.AsSpan(start + i * stride, 64);
                var differs = false;
                for (var k = 0; k < 16; k++)
                    differs |= MathF.Abs(BinaryPrimitives.ReadSingleLittleEndian(at[(k * 4)..]) - matrix[k]) > 1e-3f;
                if (!differs)
                    continue;
                for (var k = 0; k < 16; k++)
                    BinaryPrimitives.WriteSingleLittleEndian(at[(k * 4)..], matrix[k]);
                moved = true;
            }
            if (moved)
                changed++;
        }
        return changed;
    }
}
