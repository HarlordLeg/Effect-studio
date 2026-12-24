using SkiaSharp;
using ValveResourceFormat.IO;
using ValveResourceFormat.ResourceTypes;

// The textures many hero materials share: reflections (a strip of six faces, +X -X +Y -Y +Z -Z in the
// game's axes) and lighting ramps. They are published with the site, so a model lights right without the server.
//   DotaAssetBridge --shared-textures <pak01_dir.vpk> <folder>
internal static class SharedTextures
{
    internal static void Export(string archive, string folder)
    {
        using var loader = new GameFileLoader(null, null);
        var package = loader.AddPackageToSearch(Path.GetFullPath(archive));
        Directory.CreateDirectory(folder);
        var wanted = new Dictionary<string, bool>();
        foreach (var entry in package.Entries!["vmat_c"])
        {
            var file = entry.GetFullPath();
            if (!file.StartsWith("materials/models/heroes/") && !file.StartsWith("materials/models/items/"))
                continue;
            using var source = loader.LoadFile(file);
            if (source?.DataBlock is not Material { ShaderName: "hero.vfx" } m)
                continue;
            foreach (var name in new[] { "g_tCubeMap", "g_tFresnelWarp", "g_tDiffuseWarp" })
            {
                var flag = name == "g_tCubeMap" ? "F_SPECULAR_CUBE_MAP" : name == "g_tDiffuseWarp" ? "F_DIFFUSE_WARP" : null;
                if (flag is null || m.IntParams.GetValueOrDefault(flag) != 0)
                    if (m.TextureParams.TryGetValue(name, out var texture))
                        wanted[texture] = name == "g_tCubeMap";
            }
        }
        foreach (var (name, cube) in wanted)
        {
            using var source = loader.LoadFile(name + "_c");
            if (source?.DataBlock is not Texture texture)
                continue;
            using var strip = Strip(texture, cube);
            using var bytes = strip.Encode(SKEncodedImageFormat.Webp, cube ? 88 : 100);
            File.WriteAllBytes(Path.Combine(folder, Path.GetFileNameWithoutExtension(name) + ".webp"), bytes.ToArray());
        }
        Console.WriteLine(wanted.Count + " textures");
    }

    private static SKBitmap Strip(Texture texture, bool cube)
    {
        const int face = 128;
        var faces = cube ? 6 : 1;
        SKBitmap? strip = null;
        for (var i = 0; i < faces; i++)
        {
            using var bitmap = texture.GenerateBitmap(face: (Texture.CubemapFace)i);
            int width = cube ? Math.Min(face, bitmap.Width) : bitmap.Width,
                height = cube ? width : bitmap.Height,
                step = bitmap.Width / width;
            strip ??= new SKBitmap(
                new SKImageInfo(width * faces, height, SKColorType.Rgba8888, SKAlphaType.Opaque)
            );
            for (var y = 0; y < height; y++)
            for (var x = 0; x < width; x++)
            {
                int r = 0,
                    g = 0,
                    b = 0;
                for (var v = 0; v < step; v++)
                for (var u = 0; u < step; u++)
                {
                    var c = bitmap.GetPixel(x * step + u, y * step + v);
                    r += c.Red;
                    g += c.Green;
                    b += c.Blue;
                }
                var n = step * step;
                strip.SetPixel(i * width + x, y, new SKColor((byte)(r / n), (byte)(g / n), (byte)(b / n)));
            }
        }
        return strip!;
    }
}
