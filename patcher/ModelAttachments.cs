using System.Text.Json;
using ValveKeyValue;
using ValveResourceFormat;
using ValveResourceFormat.ResourceTypes;

// --model-attachments: the attachment points of a model and of the mesh files it draws, as a list of names;
// for a particle, the points its control points follow, as "entity:name".
internal static class ModelAttachments
{
    // Host: only the points whose bones this model has too, so that they can be copied to it.
    private sealed record Row(string[] Inputs, string? Host = null);

    private sealed record Request(Row[] Models, string Output);

    internal static void Run(string manifest)
    {
        var request =
            JsonSerializer.Deserialize<Request>(
                File.ReadAllText(manifest),
                new JsonSerializerOptions { PropertyNameCaseInsensitive = true }
            ) ?? throw new InvalidDataException("Invalid attachment manifest");
        File.WriteAllText(
            request.Output,
            JsonSerializer.Serialize(
                request.Models.Select(m =>
                {
                    var bones = m.Host is null ? null : Bones(m.Host);
                    return m.Inputs.SelectMany(input => Names(input, bones)).Distinct().Order().ToArray();
                })
            )
        );
    }

    private static HashSet<string> Bones(string file)
    {
        using var resource = new Resource { FileName = file };
        resource.Read(file);
        var model = resource.DataBlock as Model ?? throw new InvalidDataException("Expected a model: " + file);
        return model.Skeleton.Bones.Select(b => b.Name).ToHashSet(StringComparer.Ordinal);
    }

    private static string[] Names(string file, HashSet<string>? bones)
    {
        bool Fits(ValveResourceFormat.ResourceTypes.ModelData.Attachments.Attachment point) =>
            bones is null
            || Enumerable.Range(0, point.Length).All(i => point[i].Name.Length == 0 || bones.Contains(point[i].Name));
        IEnumerable<string> Of(
            IEnumerable<KeyValuePair<string, ValveResourceFormat.ResourceTypes.ModelData.Attachments.Attachment>> points
        ) => points.Where(p => Fits(p.Value)).Select(p => p.Key);
        using var resource = new Resource { FileName = file };
        resource.Read(file);
        return resource.DataBlock switch
        {
            Model model => Of(model.Attachments)
                .Concat(
                    MeshPoints
                        .Of(resource)
                        .Where(p => bones is null || p.Bones.All(b => b.Length == 0 || bones.Contains(b)))
                        .Select(p => p.Name)
                )
                .ToArray(),
            Mesh mesh => Of(mesh.Attachments).ToArray(),
            ParticleSystem particle => Points(particle.Data).ToArray(),
            _ => throw new InvalidDataException("Expected a model, a mesh or a particle: " + file),
        };
    }

    private static IEnumerable<string> Points(KVObject particle)
    {
        if (!particle.TryGetValue("m_controlPointConfigurations", out var configurations) || !configurations.IsArray)
            yield break;
        foreach (var configuration in configurations.Values)
            if (configuration.TryGetValue("m_drivers", out var drivers) && drivers.IsArray)
                foreach (var driver in drivers.Values)
                    if (driver.TryGetValue("m_attachmentName", out var name) && name.ToString(null) is { Length: > 0 } text)
                        yield return (driver.TryGetValue("m_entityName", out var entity) ? entity.ToString(null) : "self")
                            + ":"
                            + text;
    }
}
