using System.Buffers.Binary;
using System.Text;
using ValveKeyValue;

internal static class VisibleMeshesTests
{
    static KVObject Row(int index)
    {
        var r = KVObject.Collection();
        r["m_nMeshIndex"] = new KVObject(index);
        return r;
    }

    // Two meshes on one "head" bone: only the merged one was skinned 35 units lower.
    static void BindPoses()
    {
        var json = Encoding.UTF8.GetBytes(
            """
            {"nodes":[{"name":"head"},{"mesh":0,"skin":0},{"mesh":1,"skin":1}],
             "meshes":[{"name":"hero.vmdl_c.body"},{"name":"hero.vmdl_c.hat"}],
             "skins":[{"joints":[0],"inverseBindMatrices":0},{"joints":[0],"inverseBindMatrices":1}],
             "accessors":[{"bufferView":0},{"bufferView":0,"byteOffset":64}],"bufferViews":[{"byteLength":128}]}
            """
        );
        var length = (json.Length + 3) & ~3;
        var glb = new byte[28 + length + 128];
        glb.AsSpan(20, length).Fill(32);
        json.CopyTo(glb, 20);
        BinaryPrimitives.WriteInt32LittleEndian(glb.AsSpan(12), length);
        float[] Pose(float height) => [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, -height];
        float Height(int table) =>
            BinaryPrimitives.ReadSingleLittleEndian(glb.AsSpan(28 + length + table * 64 + 14 * 4)) / -0.0254f;
        for (var table = 0; table < 2; table++)
        for (var i = 0; i < 16; i++)
            BinaryPrimitives.WriteSingleLittleEndian(
                glb.AsSpan(28 + length + table * 64 + i * 4),
                MeshBindPoses.ToGltf(Pose(225))[i]
            );
        var changed = MeshBindPoses.Rewrite(
            glb,
            new()
            {
                ["body"] = new() { ["head"] = Pose(225) },
                ["hat"] = new() { ["head"] = Pose(190) },
            }
        );
        if (changed != 1 || MathF.Abs(Height(0) - 225) > 0.01f || MathF.Abs(Height(1) - 190) > 0.01f)
            throw new Exception("A merged mesh must keep the bind pose it was skinned with");
    }

    public static int Main()
    {
        var rows = new[] { Row(0), Row(1), Row(2), Row(3) };
        var masks = new[] { new KVObject(1UL), new KVObject(0UL), new KVObject(4UL) };
        var selected = VisibleMeshExport.VisibleRows(rows, masks, 1);
        if (selected.Length != 2 || !ReferenceEquals(selected[0], rows[0]) || !ReferenceEquals(selected[1], rows[3]))
            throw new Exception("Hidden or alternate geometry leaked into preview");
        if (VisibleMeshExport.VisibleRows(rows, masks, 5).Length != 3)
            throw new Exception("Visible geometry omitted");
        if (VisibleMeshExport.Mask(new KVObject(-1L)) != ulong.MaxValue)
            throw new Exception("Legacy mask changed");
        if (VisibleMeshExport.VisibleRows(rows, System.Array.Empty<KVObject>(), 1).Length != 4)
            throw new Exception("Unknown metadata must be retained");
        BindPoses();
        Console.WriteLine(
            "[OK] Hidden mesh filtering preserves visible geometry, original indices and unknown metadata"
        );
        return 0;
    }
}
