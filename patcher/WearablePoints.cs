using System.Security.Cryptography;
using System.Text;
using System.Text.RegularExpressions;
using ValveKeyValue;
using ValveResourceFormat;
using ValveResourceFormat.ResourceTypes;

// The effects of a merged wearable run on the hero, and a hero keeps one attachment point of a name. Two items, or an
// item and the hero, often use the same name for different places (bow_mid, attach_eye_l), so the effect of one would
// move to the point of the other. Each effect therefore follows a copy of its own model's point under a name of its own.
internal sealed class WearablePoints
{
    internal sealed record Wearable(string Input, string Source, bool MetadataOnly, bool Launches);

    internal sealed record Aliases(
        Dictionary<string, string> Host,
        Dictionary<string, Dictionary<string, string>> Wearables,
        Dictionary<string, List<string>> Effects
    );

    private sealed record Names(Dictionary<string, string> Own, Dictionary<string, string> Host);

    private static readonly Regex Launch = new("name\\s*=\\s*resource:\\s*\"([^\"]+\\.vpcf)\"");
    private readonly Dictionary<string, List<Names>> effects = new(StringComparer.Ordinal);

    internal Aliases Plan(string host, IEnumerable<Wearable> wearables)
    {
        var rows = wearables.Select(w => (Wearable: w, Model: Read(w.Input))).ToArray();
        var hostPoints = Read(host).Points;
        var hostAliases = new Dictionary<string, string>(StringComparer.Ordinal);
        foreach (var name in hostPoints)
            if (rows.Any(r => !r.Wearable.MetadataOnly && Has(r.Model.Points, name)))
                hostAliases[name] = "harlord_hero_" + name;
        var own = new Dictionary<string, Dictionary<string, string>>(StringComparer.Ordinal);
        var launched = new Dictionary<string, List<string>>(StringComparer.Ordinal);
        for (var i = 0; i < rows.Length; i++)
        {
            var (wearable, model) = rows[i];
            var names = own[wearable.Input] = new Dictionary<string, string>(StringComparer.Ordinal);
            launched[wearable.Input] = [];
            if (!wearable.Launches || model.Effects.Length == 0)
                continue;
            launched[wearable.Input].AddRange(model.Effects);
            var profile = TesterAttachmentProfiles.Prefix(wearable.Source);
            var prefix = "harlord_" + Convert.ToHexString(SHA256.HashData(Encoding.UTF8.GetBytes(wearable.Source)))[..8];
            foreach (var name in model.Points)
                if (
                    (profile is null || !TesterAttachmentProfiles.Rename(profile, name))
                    && (
                        wearable.MetadataOnly
                        || Has(hostPoints, name)
                        || rows.Where((_, other) => other != i).Any(r => Has(r.Model.Points, name))
                    )
                )
                    names[name] = prefix.ToLowerInvariant() + "_" + name;
        }
        return new Aliases(hostAliases, own, launched);
    }

    // Called once the hero is written: only the names it really has are used.
    internal void Apply(string output, Aliases aliases)
    {
        var written = Read(output).Points.ToHashSet(StringComparer.Ordinal);
        Dictionary<string, string> Kept(Dictionary<string, string> names) =>
            names.Where(p => written.Contains(p.Value)).ToDictionary(StringComparer.OrdinalIgnoreCase);
        var host = Kept(aliases.Host);
        foreach (var (input, launched) in aliases.Effects)
        {
            var own = Kept(aliases.Wearables[input]);
            foreach (var effect in launched.Distinct())
                Add(effect, own, host);
        }
    }

    internal void Add(string effect, Dictionary<string, string> own, Dictionary<string, string> host)
    {
        if (!effects.TryGetValue(effect, out var rows))
            effects[effect] = rows = [];
        rows.Add(new Names(own, host));
    }

    // One file launched by several items cannot follow the points of each: it keeps the shared names.
    internal int Rename(string effect, KVObject particle)
    {
        if (
            !effects.TryGetValue(effect, out var rows)
            || rows.Count != 1
            || !particle.TryGetValue("m_controlPointConfigurations", out var configurations)
        )
            return 0;
        var changed = 0;
        foreach (var configuration in configurations.Values)
            if (configuration.TryGetValue("m_drivers", out var drivers))
                foreach (var driver in drivers.Values)
                {
                    if (!driver.TryGetValue("m_attachmentName", out var value))
                        continue;
                    var name = value.ToString(null);
                    var parent = driver.TryGetValue("m_entityName", out var entity) && entity.ToString(null) == "parent";
                    if ((parent || !rows[0].Own.TryGetValue(name, out var alias)) && !rows[0].Host.TryGetValue(name, out alias))
                        continue;
                    driver["m_attachmentName"] = new KVObject(alias);
                    driver["m_entityName"] = new KVObject("self");
                    changed++;
                }
        return changed;
    }

    private static bool Has(string[] names, string name) => names.Contains(name, StringComparer.OrdinalIgnoreCase);

    private static (string[] Points, string[] Effects) Read(string file)
    {
        using var resource = new Resource { FileName = file };
        resource.Read(file);
        var model = resource.DataBlock as Model ?? throw new InvalidDataException("Expected a model: " + file);
        var text = model.Data["m_modelInfo"].TryGetValue("m_keyValueText", out var value) ? value.ToString(null) : "";
        return (
            model
                .Attachments.Keys.Concat(model.GetEmbeddedMeshes().SelectMany(m => m.Mesh.Attachments.Keys))
                .Distinct(StringComparer.Ordinal)
                .ToArray(),
            Launch.Matches(text).Select(m => m.Groups[1].Value).Distinct().ToArray()
        );
    }
}
