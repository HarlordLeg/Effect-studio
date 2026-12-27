using System.Globalization;
using ValveKeyValue;
using ValveResourceFormat;
using ValveResourceFormat.ResourceTypes;

// The attachment points of a model's own meshes, read from the mesh descriptions alone. Model.GetEmbeddedMeshes also
// unpacks every vertex buffer, and VRF cannot unpack all the game can: the Spectre arcana's head meshes end it with
// "Tail size incorrect", although nobody asked for a vertex.
internal static class MeshPoints
{
    internal sealed record Point(string Name, string[] Bones);

    internal static IEnumerable<Point> Of(Resource resource)
    {
        foreach (var block in resource.Blocks.Where(b => b.Type == BlockType.MDAT))
        {
            var data = block switch
            {
                BinaryKV3 kv => kv.Data.Root,
                KeyValuesOrNTRO values => values.Data,
                _ => throw new InvalidDataException("Unknown mesh description: " + block.GetType().Name),
            };
            foreach (var point in Of(data))
                yield return point;
        }
    }

    internal static IEnumerable<Point> Of(KVObject mesh)
    {
        if (!mesh.TryGetValue("m_attachments", out var rows))
            yield break;
        foreach (var row in rows.Values)
        {
            var value = row["value"];
            var count = value["m_nInfluences"].ToInt32(CultureInfo.InvariantCulture);
            yield return new Point(
                row["key"].ToString(CultureInfo.InvariantCulture),
                value["m_influenceNames"]
                    .Values.Take(count)
                    .Select(name => name.ToString(CultureInfo.InvariantCulture))
                    .ToArray()
            );
        }
    }
}
