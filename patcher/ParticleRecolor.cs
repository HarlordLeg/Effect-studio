using System.Globalization;
using ValveKeyValue;
using ValveResourceFormat;
using ValveResourceFormat.ResourceTypes;

internal static class ParticleRecolor
{
    private static KVObject Bytes(int[] rgb, KVObject? old = null)
    {
        var a = KVObject.Array();
        foreach (var c in rgb)
            a.Add(new KVObject(c));
        if (old is not null && old.IsArray && old.Count > 3)
            a.Add(old[3]);
        return a;
    }

    private static KVObject Vector(int[] rgb, double scale = 1)
    {
        var a = KVObject.Array();
        foreach (var c in rgb)
            a.Add(new KVObject(c / 255d * scale));
        return a;
    }

    private static bool ColorField(KVObject n)
    {
        foreach (var k in new[] { "m_nFieldOutput", "m_nOutputField" })
            if (n.TryGetValue(k, out var f))
                return f.ValueType == KVValueType.String
                    ? f.ToString(null).Contains("TINT_RGB", StringComparison.OrdinalIgnoreCase)
                        || f.ToString(null).Contains("GLOW_RGB", StringComparison.OrdinalIgnoreCase)
                    : f.ToInt32(CultureInfo.InvariantCulture) is 6 or 22;
        return n.TryGetValue("_class", out var cls) && (cls.ToString(null) is "C_INIT_InitVec" or "C_OP_SetVec");
    }

    // A colour this dark gives no light of its own: it has to cover what lies behind it instead.
    private const int DarkLimit = 48;

    private static bool HasShapedAlpha(KVObject texture, IReadOnlyDictionary<string, string>? sources)
    {
        if (!texture.TryGetValue("m_hTexture", out var value) || value.ValueType != KVValueType.String)
            return false;
        var path = value.ToString(CultureInfo.InvariantCulture);
        return ShapedAlpha.Has(sources is not null && sources.TryGetValue(path, out var stock) ? stock : path);
    }

    private static void ScaleAlpha(KVObject renderer, double factor)
    {
        if (!renderer.TryGetValue("m_flAlphaScale", out var old))
        {
            renderer["m_flAlphaScale"] = new KVObject(factor);
            return;
        }
        if (old.IsArray)
            return;
        if (!old.IsCollection)
        {
            renderer["m_flAlphaScale"] = new KVObject(old.ToDouble(CultureInfo.InvariantCulture) * factor);
            return;
        }
        if (!old.TryGetValue("m_nType", out var type) || type.ToString(null) != "PF_TYPE_LITERAL")
            return;
        var literal = old.TryGetValue("m_flLiteralValue", out var value)
            ? value.ToDouble(CultureInfo.InvariantCulture)
            : 1d;
        old["m_flLiteralValue"] = new KVObject(literal * factor);
    }

    // Near-black contributes almost no light in the glow modes. Use the renderer's
    // default alpha blend so the same sprite coverage darkens the background.
    // sources: the stock path of each texture that was already given another one.
    internal static void EnableDarkBlend(
        KVObject root,
        int[] rgb,
        IReadOnlyDictionary<string, string>? sources = null
    )
    {
        if (rgb.Max() > DarkLimit || !root.TryGetValue("m_Renderers", out var renderers) || !renderers.IsArray)
            return;
        var second = new List<KVObject>();
        foreach (var renderer in renderers.Values)
        {
            if (
                !renderer.TryGetValue("_class", out var cls)
                || cls.ToString(null) is not ("C_OP_RenderSprites" or "C_OP_RenderTrails" or "C_OP_RenderRopes")
            )
                continue;
            var mode = renderer.TryGetValue("m_nOutputBlendMode", out var blend) ? blend.ToString(null) : null;
            if (mode == "PARTICLE_OUTPUT_BLEND_MODE_MOD2X")
                continue;
            var glow =
                mode
                    is "PARTICLE_OUTPUT_BLEND_MODE_ADD"
                        or "PARTICLE_OUTPUT_BLEND_MODE_HALF_BLEND_ADD"
                        or "PARTICLE_OUTPUT_BLEND_MODE_LIGHTEN";
            var addSelf = renderer.ContainsKey("m_flAddSelfAmount");
            if (glow)
                renderer.Remove("m_nOutputBlendMode");
            // Additive sprites can store the silhouette in RGB with opaque alpha.
            if (
                (glow || addSelf)
                && renderer.TryGetValue("m_vecTexturesInput", out var textures)
                && textures.IsArray
            )
                foreach (var texture in textures.Values)
                    if (
                        texture.IsCollection
                        && (
                            !texture.TryGetValue("m_nTextureChannels", out var channels)
                            || channels.ToString(null)
                                is "SPRITECARD_TEXTURE_CHANNEL_MIX_RGB"
                                    or "SPRITECARD_TEXTURE_CHANNEL_MIX_RGBA"
                        )
                        && !HasShapedAlpha(texture, sources)
                    )
                        texture["m_nTextureChannels"] = new KVObject("SPRITECARD_TEXTURE_CHANNEL_MIX_A_RGBALPHA");
            if (addSelf)
                renderer["m_flAddSelfAmount"] = new KVObject(0d);
            // Glows pile up light out of faint cards. As cover, faint cards leave a grey haze: make them denser.
            ScaleAlpha(renderer, glow ? 2.5 : 1.8);
            if (glow)
                second.Add(MapWeather.Clone(renderer));
        }
        foreach (var renderer in second)
            renderers.Add(renderer);
    }

    internal static void Apply(
        KVObject root,
        int[] rgb,
        IReadOnlyDictionary<string, string>? sources = null
    )
    {
        void Visit(KVObject node)
        {
            if (node.IsArray)
            {
                foreach (var child in node.Values)
                    Visit(child);
                return;
            }
            if (!node.IsCollection)
                return;
            var field = ColorField(node);
            var cls = node.TryGetValue("_class", out var c) ? c.ToString(null) : "";
            foreach (var key in node.Keys.ToArray())
            {
                var old = node[key];
                if (
                    key
                    is "m_ConstantColor"
                        or "m_ColorMin"
                        or "m_ColorMax"
                        or "m_ColorFade"
                        or "m_Color"
                        or "m_LiteralColor"
                )
                {
                    if (old.IsArray && old.Count >= 3)
                        node[key] = Bytes(rgb, old);
                }
                else if (
                    field
                    && (
                        key
                        is "m_vecOutput"
                            or "m_vecOutputMin"
                            or "m_vecOutputMax"
                            or "m_vOutputMin"
                            or "m_vOutputMax"
                            or "m_vecMin"
                            or "m_vecMax"
                    )
                )
                {
                    if (old.IsArray && old.Count >= 3)
                    {
                        var scale = old.Values.Take(3).Max(v => Math.Abs(v.ToDouble(CultureInfo.InvariantCulture)));
                        node[key] = Vector(rgb, scale);
                    }
                }
                else if (field && key == "m_InputValue")
                {
                    var input = KVObject.Collection();
                    input["m_nType"] = new KVObject("PVEC_TYPE_LITERAL_COLOR");
                    input["m_LiteralColor"] = Bytes(rgb);
                    node[key] = input;
                }
                else if (key != "m_Children")
                    Visit(old);
            }
            if (cls == "C_INIT_RandomColor")
            {
                node["m_ColorMin"] = Bytes(rgb, node.TryGetValue("m_ColorMin", out var lo) ? lo : null);
                node["m_ColorMax"] = Bytes(rgb, node.TryGetValue("m_ColorMax", out var hi) ? hi : null);
                foreach (var key in new[] { "m_ColorMin", "m_ColorMax" })
                    if (node[key].Count == 3)
                        node[key].Add(new KVObject(255));
            }
            if (field && node.TryGetValue("m_nCPInput", out var cp) && cp.ToInt32(CultureInfo.InvariantCulture) == 15)
            {
                node["m_vOutputMin"] = Vector(rgb);
                node["m_vOutputMax"] = Vector(rgb);
                node["m_nSetMethod"] = new KVObject("PARTICLE_SET_REPLACE_VALUE");
                var strength = KVObject.Collection();
                strength["m_nType"] = new KVObject("PF_TYPE_LITERAL");
                strength["m_flLiteralValue"] = new KVObject(1d);
                node["m_flOpStrength"] = strength;
            }
            if (cls.StartsWith("C_OP_Render", StringComparison.Ordinal) && node.ContainsKey("m_flAddSelfAmount"))
                node["m_flAddSelfAmount"] = new KVObject(0d);
        }
        Visit(root);
        EnableDarkBlend(root, rgb, sources);
        root["m_ConstantColor"] = Bytes(rgb);
        root["m_ConstantColor"].Add(new KVObject(255));
    }

    internal static IEnumerable<string> ColorTextures(ParticleSystem particle, Resource resource)
    {
        var names = new HashSet<string>(StringComparer.Ordinal);
        if (!particle.Data.TryGetValue("m_Renderers", out var renderers) || !renderers.IsArray)
            return names;
        void Visit(KVObject node)
        {
            if (node.IsArray)
            {
                foreach (var child in node.Values)
                    Visit(child);
            }
            else if (node.IsCollection)
                foreach (var pair in node)
                {
                    if (pair.Key == "m_hTexture")
                    {
                        var value = pair.Value;
                        string? name = null;
                        if (value.ValueType == KVValueType.UInt64)
                        {
                            var id = value.ToUInt64(CultureInfo.InvariantCulture);
                            name = resource
                                .ExternalReferences?.ResourceRefInfoList.FirstOrDefault(r => r.Id == id)
                                ?.Name;
                        }
                        else if (value.ValueType == KVValueType.String)
                            name = value.ToString(null);
                        if (
                            name is not null
                            && (
                                name.EndsWith(".vtex", StringComparison.Ordinal)
                                || name.EndsWith(".vtex_c", StringComparison.Ordinal)
                            )
                        )
                            names.Add(name.EndsWith("_c") ? name[..^2] : name);
                    }
                    else
                        Visit(pair.Value);
                }
        }
        foreach (var renderer in renderers.Values)
        {
            var cls = renderer.TryGetValue("_class", out var type) ? type.ToString(null) : "";
            if (cls is "C_OP_RenderSprites" or "C_OP_RenderTrails" or "C_OP_RenderRopes")
                Visit(renderer);
        }
        return names;
    }
}
