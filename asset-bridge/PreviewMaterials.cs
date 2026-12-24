using System.Text.Json.Nodes;
using SkiaSharp;
using ValveResourceFormat;
using ValveResourceFormat.IO;
using ValveResourceFormat.ResourceTypes;

// Keep Dota's masks and material switches for the loadout hero shader. PBR
// color/normal maps alone cannot describe additive cards or animated detail.
internal static class PreviewMaterials
{
    internal static JsonObject Describe(Resource model, IFileLoader loader, bool normals = false)
    {
        var result = new JsonObject();
        var visited = new HashSet<string>();
        var queue = new Queue<string>();
        void Refs(Resource r)
        {
            foreach (var reference in r.ExternalReferences?.ResourceRefInfoList ?? [])
                if (reference.Name.EndsWith(".vmat") || reference.Name.EndsWith(".vmesh"))
                    queue.Enqueue(reference.Name + "_c");
        }
        Refs(model);
        while (queue.TryDequeue(out var file) && visited.Count < 128)
        {
            if (!visited.Add(file))
                continue;
            try
            {
                using var source = loader.LoadFile(file);
                if (source is null)
                    continue;
                if (source.DataBlock is not Material material)
                {
                    Refs(source);
                    continue;
                }
                var row = Extract(material, loader, normals);
                result[file.EndsWith("_c") ? file[..^2] : file] = row;
            }
            catch (Exception error)
            {
                Console.WriteLine("[WARN] Preview material " + file + ": " + error.Message);
            }
        }
        return result;
    }

    internal static JsonObject Extract(Material m, IFileLoader loader, bool normals)
    {
        float F(string name, float fallback = 0) => m.FloatParams.GetValueOrDefault(name, fallback);
        bool Flag(string name) => m.IntParams.GetValueOrDefault(name) != 0;
        JsonArray V(string name, int count = 3)
        {
            var v = m.VectorParams.GetValueOrDefault(name, new System.Numerics.Vector4(1));
            return new JsonArray(
                new[] { v.X, v.Y, v.Z, v.W }.Take(count).Select(f => (JsonNode?)JsonValue.Create(f)).ToArray()
            );
        }
        var descriptor = new JsonObject
        {
            ["detailMode"] = m.IntParams.GetValueOrDefault("F_DETAIL"),
            ["detailBlend"] = F("g_flDetailBlendFactor", 1),
            ["detailScale"] = V("g_vDetailTexCoordScale", 2),
            ["detailTint"] = V("g_vDetail1ColorTint"),
            ["rimColor"] = V("g_vRimLightColor"),
            ["rimScale"] = F("g_flRimLightScale"),
            ["specColor"] = V("g_vSpecularColor"),
            ["specScale"] = F("g_flSpecularScale", 1),
            ["specExponent"] = F("g_flSpecularExponent", 16),
            ["alphaTest"] = Flag("F_ALPHA_TEST") ? F("g_flAlphaTestReference", .5f) : 0,
            ["translucent"] = Flag("F_TRANSLUCENT"),
            ["additive"] = Flag("F_ADDITIVE_BLEND"),
            ["cloak"] = Flag("F_ENABLE_CLOAK") ? F("g_flMaterialCloakFactor") : 0,
        };
        var images = new JsonObject();
        SKBitmap? Texture(string name, int cap = 512)
        {
            if (!m.TextureParams.TryGetValue(name, out var texture))
                return null;
            using var source = loader.LoadFile(texture.EndsWith("_c") ? texture : texture + "_c");
            if (source?.DataBlock is not ValveResourceFormat.ResourceTypes.Texture data)
                return null;
            var bitmap = data.GenerateBitmap();
            var scale = Math.Min(1, (float)cap / Math.Max(bitmap.Width, bitmap.Height));
            // Unpremultiplied: these channels are data, and most textures here have a zero alpha.
            var info = new SKImageInfo(
                Math.Max(1, (int)(bitmap.Width * scale)),
                Math.Max(1, (int)(bitmap.Height * scale)),
                SKColorType.Rgba8888,
                SKAlphaType.Unpremul
            );
            var plain = new SKBitmap(info);
            using (bitmap)
            {
                var step = 1 / scale;
                for (int y = 0; y < info.Height; y++)
                for (int x = 0; x < info.Width; x++)
                {
                    int r = 0,
                        g = 0,
                        b = 0,
                        a = 0,
                        n = 0;
                    var bottom = Math.Max((int)(y * step) + 1, Math.Min(bitmap.Height, (int)((y + 1) * step)));
                    var right = Math.Max((int)(x * step) + 1, Math.Min(bitmap.Width, (int)((x + 1) * step)));
                    for (int v = (int)(y * step); v < bottom; v++)
                    for (int u = (int)(x * step); u < right; u++, n++)
                    {
                        var c = bitmap.GetPixel(u, v);
                        r += c.Red;
                        g += c.Green;
                        b += c.Blue;
                        a += c.Alpha;
                    }
                    plain.SetPixel(x, y, new SKColor((byte)(r / n), (byte)(g / n), (byte)(b / n), (byte)(a / n)));
                }
            }
            return plain;
        }
        void Image(string name, SKBitmap? bitmap, Func<SKColor, SKColor>? pixel = null)
        {
            if (bitmap is null)
                return;
            // Opaque unless the alpha is a channel of ours: a browser may drop the colour under a zero alpha.
            pixel ??= c => c.WithAlpha(255);
            using (bitmap)
            {
                for (int y = 0; y < bitmap.Height; y++)
                for (int x = 0; x < bitmap.Width; x++)
                    bitmap.SetPixel(x, y, pixel(bitmap.GetPixel(x, y)));
                using var png = bitmap.Encode(SKEncodedImageFormat.Png, 100);
                images[name] = new JsonObject
                {
                    ["mime"] = "image/png",
                    ["data"] = Convert.ToBase64String(png.ToArray()),
                };
            }
        }
        // "Blend to full": hero.vfx takes each mask at least at this value.
        byte Full(byte value, string mask) =>
            (byte)Math.Max(value, Math.Clamp(F("g_fl" + mask + "BlendToFull"), 0, 1) * 255);
        try
        {
            // hero.vfx reads its masks as the Workshop packs them. Masks 1: detail, diffuse warp, metalness,
            // self-illumination; masks 2: specular, rim light, tint by base colour, specular exponent.
            // The viewer's: masks = detail, self-illumination, rim, warp; specular = specular, metalness, tint.
            using var first = Flag("F_MASKS_1") ? Texture("g_tMasks1") : null;
            using var second = Flag("F_MASKS_2") ? Texture("g_tMasks2") : null;
            static SKColor At(SKBitmap? map, int x, int y, SKBitmap size) =>
                map?.GetPixel(x * map.Width / size.Width, y * map.Height / size.Height) ?? SKColor.Empty;
            void Pack(string field, SKBitmap? size, Func<SKColor, SKColor, SKColor> mix)
            {
                if (size is null)
                    return;
                var packed = new SKBitmap(
                    new SKImageInfo(size.Width, size.Height, SKColorType.Rgba8888, SKAlphaType.Unpremul)
                );
                for (int y = 0; y < size.Height; y++)
                for (int x = 0; x < size.Width; x++)
                    packed.SetPixel(x, y, mix(At(first, x, y, size), At(second, x, y, size)));
                Image(field, packed, c => c);
            }
            var larger = (first?.Width ?? 0) * (first?.Height ?? 0) > (second?.Width ?? 0) * (second?.Height ?? 0)
                ? first
                : second;
            Pack(
                "masks",
                larger,
                (a, b) =>
                    new SKColor(
                        Full(a.Red, "Detail"),
                        Full(a.Alpha, "SelfIllum"),
                        // the shader's own name for the rim's
                        Full(b.Green, "EnvMap"),
                        Full(a.Green, "DiffuseWarp")
                    )
            );
            Pack(
                "specular",
                larger,
                (a, b) =>
                    new SKColor(
                        Full(b.Red, "Specular"),
                        Full(a.Blue, "Metalness"),
                        (byte)Math.Max(b.Blue, Math.Clamp(F("g_flReflectionsTintByBaseBlendToNone"), 0, 1) * 255)
                    )
            );
            Pack(
                "exponent",
                second,
                (_, b) =>
                {
                    var value = Full(b.Alpha, "SpecularExponent");
                    return new SKColor(value, value, value);
                }
            );
            // its alpha lights itself (F_DETAIL 2)
            Image("detail", Texture("g_tDetail"), c => c);
            Image("fresnel", Texture("g_tFresnelWarp"));
            Image("diffuseWarp", Flag("F_DIFFUSE_WARP") ? Texture("g_tDiffuseWarp") : null);
            if (normals)
                Image("normal", Texture("g_tNormal", 1024));
        }
        catch (Exception error)
        {
            Console.WriteLine("[WARN] Preview texture masks: " + error.Message);
        }
        foreach (var expression in m.DynamicExpressions)
        {
            var scroll = System.Text.RegularExpressions.Regex.Match(
                expression.Value,
                @"float2\(([-\d.]+),\s*([-\d.]+)\)"
            );
            if (expression.Key.Contains("Scroll") && scroll.Success)
                descriptor["detailScroll"] = new JsonArray(
                    float.Parse(scroll.Groups[1].Value, System.Globalization.CultureInfo.InvariantCulture),
                    float.Parse(scroll.Groups[2].Value, System.Globalization.CultureInfo.InvariantCulture)
                );
        }
        return new JsonObject { ["descriptor"] = descriptor, ["images"] = images };
    }
}
