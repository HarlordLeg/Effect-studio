using System.Text.Json;
using SkiaSharp;
using ValveResourceFormat;
using ValveResourceFormat.ResourceTypes;

internal static class EditorTextures
{
    private sealed record Surface(string Image, int Layer = 0, int Face = 0);

    private sealed record Request(
        string Input,
        string Output,
        string? Image = null,
        bool Resize = false,
        int Layer = 0,
        int Face = 0,
        Surface[]? Images = null,
        string Role = "unknown"
    );

    private static SKBitmap Decode(string file)
    {
        var bytes = File.ReadAllBytes(file);
        if (!file.EndsWith(".tga", StringComparison.OrdinalIgnoreCase))
        {
            if (bytes.Length < 24 || !bytes.AsSpan(0, 8).SequenceEqual(new byte[] { 137, 80, 78, 71, 13, 10, 26, 10 }))
                throw new InvalidDataException("Expected PNG signature");
            var pw = System.Buffers.Binary.BinaryPrimitives.ReadUInt32BigEndian(bytes.AsSpan(16, 4));
            var ph = System.Buffers.Binary.BinaryPrimitives.ReadUInt32BigEndian(bytes.AsSpan(20, 4));
            if (pw < 1 || ph < 1 || pw > 8192 || ph > 8192 || (long)pw * ph > 16777216)
                throw new InvalidDataException("Texture size limit");
            using var codec = SKCodec.Create(new MemoryStream(bytes)) ?? throw new InvalidDataException("Invalid PNG");
            var decoded = new SKBitmap(new SKImageInfo((int)pw, (int)ph, SKColorType.Rgba8888, SKAlphaType.Unpremul));
            if (codec.GetPixels(decoded.Info, decoded.GetPixels()) != SKCodecResult.Success)
            {
                decoded.Dispose();
                throw new InvalidDataException("Invalid PNG pixels");
            }
            return decoded;
        }
        if (bytes.Length < 18 || bytes[1] != 0 || bytes[2] is not (2 or 10) || bytes[16] is not (24 or 32))
            throw new InvalidDataException("Expected true-color 24/32-bit TGA");
        var width = BitConverter.ToUInt16(bytes, 12);
        var height = BitConverter.ToUInt16(bytes, 14);
        if (width < 1 || height < 1 || width > 8192 || height > 8192 || (long)width * height > 16777216)
            throw new InvalidDataException("Texture size limit");
        var bitmap = new SKBitmap(width, height, SKColorType.Rgba8888, SKAlphaType.Unpremul);
        var pixels = new SKColor[width * height];
        var at = 18 + bytes[0];
        var channels = bytes[16] / 8;
        SKColor Read()
        {
            if (at + channels > bytes.Length)
                throw new InvalidDataException("Truncated TGA");
            var c = new SKColor(bytes[at + 2], bytes[at + 1], bytes[at], channels == 4 ? bytes[at + 3] : (byte)255);
            at += channels;
            return c;
        }
        for (var i = 0; i < pixels.Length; )
        {
            var run = 1;
            var repeated = false;
            if (bytes[2] == 10)
            {
                if (at >= bytes.Length)
                    throw new InvalidDataException("Truncated TGA packet");
                var p = bytes[at++];
                run = (p & 127) + 1;
                repeated = (p & 128) != 0;
            }
            if (i + run > pixels.Length)
                throw new InvalidDataException("Invalid TGA run");
            var c = repeated ? Read() : default;
            for (var j = 0; j < run; j++)
                pixels[i++] = repeated ? c : Read();
        }
        for (var y = 0; y < height; y++)
        for (var x = 0; x < width; x++)
            bitmap.SetPixel(
                x,
                y,
                pixels[
                    ((bytes[17] & 32) != 0 ? y : height - y - 1) * width + ((bytes[17] & 16) != 0 ? width - x - 1 : x)
                ]
            );
        return bitmap;
    }

    internal static int Faces(Texture t) => ((int)t.Flags & 0x10) != 0 ? 6 : 1;

    // Block compression alone leaves up to a few percent of colour in a grey texture.
    internal static bool HasOwnColor(Texture texture)
    {
        if (texture.Depth * Faces(texture) > 256)
            return false;
        long chroma = 0,
            light = 0;
        for (int layer = 0; layer < texture.Depth; layer++)
        for (int face = 0; face < Faces(texture); face++)
        {
            using var bitmap = texture.GenerateBitmap((uint)layer, (Texture.CubemapFace)face);
            foreach (var c in bitmap.Pixels)
            {
                int high = Math.Max(c.Red, Math.Max(c.Green, c.Blue));
                chroma += high - Math.Min(c.Red, Math.Min(c.Green, c.Blue));
                light += high;
            }
        }
        return chroma * 10 > light;
    }

    internal static bool NeutralizeColor(Texture texture, string output)
    {
        var changes = new Dictionary<(int, int), SKBitmap>();
        try
        {
            for (int layer = 0; layer < texture.Depth; layer++)
            for (int face = 0; face < Faces(texture); face++)
            {
                var bitmap = texture.GenerateBitmap((uint)layer, (Texture.CubemapFace)face);
                var pixels = bitmap.Pixels;
                bool changed = false;
                for (int i = 0; i < pixels.Length; i++)
                {
                    var c = pixels[i];
                    if (c.Red == c.Green && c.Green == c.Blue)
                        continue;
                    var value = Math.Max(c.Red, Math.Max(c.Green, c.Blue));
                    pixels[i] = new SKColor(value, value, value, c.Alpha);
                    changed = true;
                }
                if (changed)
                {
                    bitmap.Pixels = pixels;
                    changes.Add((layer, face), bitmap);
                }
                else
                    bitmap.Dispose();
            }
            if (changes.Count == 0)
                return false;
            WriteSurfaces(texture, changes, output);
            return true;
        }
        finally
        {
            foreach (var bitmap in changes.Values)
                bitmap.Dispose();
        }
    }

    internal static void Write(Texture texture, SKBitmap bitmap, string output) =>
        WriteSurfaces(texture, new Dictionary<(int, int), SKBitmap> { { (0, 0), bitmap } }, output);

    private static void WriteSurfaces(Texture texture, Dictionary<(int, int), SKBitmap> changes, string output)
    {
        var first = changes.Values.First();
        int width = first.Width,
            height = first.Height,
            faces = Faces(texture),
            depth = texture.Depth;
        bool volume = ((int)texture.Flags & 0x20) != 0;
        if (depth < 1 || depth * faces > 256 || (long)width * height * depth * faces > 67108864)
            throw new InvalidDataException("Texture surface limit");
        if (changes.Keys.Any(k => k.Item1 < 0 || k.Item1 >= depth || k.Item2 < 0 || k.Item2 >= faces))
            throw new InvalidDataException("Invalid texture layer/face");
        if (changes.Values.Any(b => b.Width != width || b.Height != height))
            throw new InvalidDataException("Texture surface dimensions differ");
        using var source = texture.GenerateBitmap();
        if (
            (depth > 1 || faces > 1 || texture.GetSpriteSheetData() is not null)
            && (width != source.Width || height != source.Height)
        )
            throw new InvalidDataException("Keep authored dimensions for sheets, arrays, cube and volume textures");
        var pixels = new List<SKColor[]>();
        for (int layer = 0; layer < depth; layer++)
        for (int face = 0; face < faces; face++)
        {
            if (changes.TryGetValue((layer, face), out var changed))
                pixels.Add(changed.Pixels);
            else
            {
                using var image = texture.GenerateBitmap((uint)layer, (Texture.CubemapFace)face);
                pixels.Add(image.Pixels);
            }
        }
        var levels = new List<List<SKColor[]>>();
        int w = width,
            h = height,
            d = depth;
        while (true)
        {
            levels.Add(pixels);
            if (w == 1 && h == 1 && (!volume || d == 1))
                break;
            int nw = Math.Max(1, w / 2),
                nh = Math.Max(1, h / 2),
                nd = volume ? Math.Max(1, d / 2) : d;
            var next = new List<SKColor[]>();
            for (int z = 0; z < nd; z++)
            for (int f = 0; f < faces; f++)
            {
                var dst = new SKColor[nw * nh];
                for (int y = 0; y < nh; y++)
                for (int x = 0; x < nw; x++)
                {
                    int r = 0,
                        g = 0,
                        b = 0,
                        a = 0,
                        n = 0;
                    for (int dz = 0; dz < (volume ? 2 : 1); dz++)
                    for (int dy = 0; dy < 2; dy++)
                    for (int dx = 0; dx < 2; dx++)
                    {
                        var c = pixels[Math.Min(d - 1, volume ? z * 2 + dz : z) * faces + f][
                            Math.Min(h - 1, y * 2 + dy) * w + Math.Min(w - 1, x * 2 + dx)
                        ];
                        r += c.Red;
                        g += c.Green;
                        b += c.Blue;
                        a += c.Alpha;
                        n++;
                    }
                    dst[y * nw + x] = new SKColor((byte)(r / n), (byte)(g / n), (byte)(b / n), (byte)(a / n));
                }
                next.Add(dst);
            }
            pixels = next;
            w = nw;
            h = nh;
            d = nd;
        }
        var extras = texture
            .ExtraData.Where(p => p.Key.ToString() != "COMPRESSED_MIP_SIZE")
            .Select(p => (Type: (uint)p.Key, Data: p.Value.ToArray(), Name: p.Key.ToString()))
            .ToArray();
        if (width != source.Width || height != source.Height)
            foreach (var e in extras)
                if (e.Name == "METADATA" && e.Data.Length >= 6)
                {
                    BitConverter.GetBytes((ushort)width).CopyTo(e.Data, 2);
                    BitConverter.GetBytes((ushort)height).CopyTo(e.Data, 4);
                }
        int dataSize = 40 + extras.Length * 12 + extras.Sum(e => e.Data.Length);
        using var stream = File.Create(output);
        using var writer = new BinaryWriter(stream);
        writer.Write((uint)(28 + dataSize));
        writer.Write((ushort)12);
        writer.Write((ushort)1);
        writer.Write(8u);
        writer.Write(1u);
        writer.Write(System.Text.Encoding.ASCII.GetBytes("DATA"));
        writer.Write(8u);
        writer.Write((uint)dataSize);
        writer.Write((ushort)1);
        writer.Write((ushort)texture.Flags);
        writer.Write(texture.Reflectivity.X);
        writer.Write(texture.Reflectivity.Y);
        writer.Write(texture.Reflectivity.Z);
        writer.Write(texture.Reflectivity.W);
        writer.Write((ushort)width);
        writer.Write((ushort)height);
        writer.Write((ushort)depth);
        writer.Write((byte)4);
        writer.Write((byte)levels.Count);
        writer.Write(0u);
        writer.Write(extras.Length > 0 ? 8u : 0u);
        writer.Write((uint)extras.Length);
        int offset = 40 + extras.Length * 12;
        for (int i = 0; i < extras.Length; i++)
        {
            writer.Write(extras[i].Type);
            writer.Write((uint)(offset - (40 + i * 12 + 4)));
            writer.Write((uint)extras[i].Data.Length);
            offset += extras[i].Data.Length;
        }
        foreach (var e in extras)
            writer.Write(e.Data);
        foreach (var level in levels.AsEnumerable().Reverse())
        foreach (var surface in level)
        foreach (var p in surface)
        {
            writer.Write(p.Red);
            writer.Write(p.Green);
            writer.Write(p.Blue);
            writer.Write(p.Alpha);
        }
    }

    private static bool SamePixels(SKBitmap a, SKBitmap b, bool color)
    {
        if (a.Width != b.Width || a.Height != b.Height)
            return false;
        bool Equal(SKColor[] aa, SKColor[] bb, bool visibleOnly)
        {
            for (int i = 0; i < aa.Length; i++)
                if (aa[i].Alpha != bb[i].Alpha || ((!visibleOnly || aa[i].Alpha != 0) && aa[i] != bb[i]))
                    return false;
            return true;
        }
        var pixels = a.Pixels;
        if (Equal(pixels, b.Pixels, false))
            return true;
        if (!color)
            return false;
        if (Equal(pixels, b.Pixels, true))
            return true;
        using var image = SKImage.FromBitmap(b);
        using var png = image.Encode(SKEncodedImageFormat.Png, 100);
        using var roundtrip = SKBitmap.Decode(png.ToArray());
        return roundtrip is not null && Equal(pixels, roundtrip.Pixels, true);
    }

    public static void Run(string manifest)
    {
        var request = JsonSerializer.Deserialize<Request>(
            File.ReadAllText(manifest),
            new JsonSerializerOptions { PropertyNameCaseInsensitive = true }
        ) ?? throw new InvalidDataException("Empty texture request");
        using var r = new Resource { FileName = request.Input };
        r.Read(request.Input);
        if (r.DataBlock is not Texture texture)
            throw new InvalidDataException("Expected compiled texture");
        int faces = Faces(texture);
        if (request.Layer < 0 || request.Layer >= texture.Depth || request.Face < 0 || request.Face >= faces)
            throw new InvalidDataException("Invalid texture layer/face");
        using var original = texture.GenerateBitmap((uint)request.Layer, (Texture.CubemapFace)request.Face);
        if (request.Image is null && request.Images is null)
        {
            using var image = SKImage.FromBitmap(original);
            using var data = image.Encode(SKEncodedImageFormat.Png, 100);
            File.WriteAllBytes(request.Output, data.ToArray());
            Console.WriteLine(
                JsonSerializer.Serialize(
                    new
                    {
                        width = original.Width,
                        height = original.Height,
                        layers = texture.Depth,
                        faces,
                        sheet = texture.GetSpriteSheetData() is not null,
                        layer = request.Layer,
                        face = request.Face,
                    }
                )
            );
            return;
        }
        var entries = request.Images ?? new[] { new Surface(request.Image!, request.Layer, request.Face) };
        if (entries.Length < 1 || entries.Length > 256)
            throw new InvalidDataException("Texture surface limit");
        var changes = new Dictionary<(int, int), SKBitmap>();
        try
        {
            foreach (var e in entries)
            {
                var bitmap = Decode(e.Image);
                if (!changes.TryAdd((e.Layer, e.Face), bitmap))
                {
                    bitmap.Dispose();
                    throw new InvalidDataException("Duplicate texture surface");
                }
                if (!request.Resize && (bitmap.Width != original.Width || bitmap.Height != original.Height))
                    throw new InvalidDataException("Texture dimensions differ; explicitly allow resizing");
            }
            bool unchanged = true;
            foreach (var entry in changes)
            {
                using var baseImage = texture.GenerateBitmap(
                    (uint)entry.Key.Item1,
                    (Texture.CubemapFace)entry.Key.Item2
                );
                if (!SamePixels(baseImage, entry.Value, request.Role == "color"))
                {
                    unchanged = false;
                    break;
                }
            }
            if (unchanged)
            {
                File.Copy(request.Input, request.Output, true);
                Console.WriteLine(
                    JsonSerializer.Serialize(
                        new
                        {
                            width = texture.Width,
                            height = texture.Height,
                            mips = texture.NumMipLevels,
                            layers = texture.Depth,
                            faces,
                            unchanged = true,
                        }
                    )
                );
                return;
            }
            WriteSurfaces(texture, changes, request.Output);
            using var check = new Resource { FileName = request.Output };
            check.Read(request.Output);
            if (check.DataBlock is not Texture result || result.Depth != texture.Depth || Faces(result) != faces)
                throw new InvalidDataException("Texture verification failed");
            foreach (var (key, bitmap) in changes)
            {
                using var decoded = result.GenerateBitmap((uint)key.Item1, (Texture.CubemapFace)key.Item2);
                if (!decoded.Pixels.SequenceEqual(bitmap.Pixels))
                    throw new InvalidDataException("Texture pixel/alpha verification failed");
            }
            foreach (var e in texture.ExtraData)
                if (
                    e.Key.ToString() == "SHEET"
                    && (!result.ExtraData.TryGetValue(e.Key, out var data) || !data.SequenceEqual(e.Value))
                )
                    throw new InvalidDataException("Sprite sheet metadata changed");
            Console.WriteLine(
                JsonSerializer.Serialize(
                    new
                    {
                        width = result.Width,
                        height = result.Height,
                        mips = result.NumMipLevels,
                        layers = result.Depth,
                        faces,
                        sheet = result.GetSpriteSheetData() is not null,
                    }
                )
            );
        }
        finally
        {
            foreach (var bitmap in changes.Values)
                bitmap.Dispose();
        }
    }
}
