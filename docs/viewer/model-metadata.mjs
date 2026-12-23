// Attachment points, sequences and items_game settings published with the site (tools/build-model-metadata.mjs).
export const modelMetadataFile = model => {
  const [, kind, folder] = String(model).split('/');
  return `${kind}-${folder}.json`.toLowerCase().replace(/[^a-z0-9_.-]/g, '_');
};
const known = /^models\/(heroes|items)\/[^/]+\/.+\.vmdl_c$/;
const attachment = ([bones, offsets, rotations, weights, ignoreRotation]) => ({
  bones,
  offsets,
  rotations,
  weights,
  ignoreRotation: !!ignoreRotation
});
const sequence = ([name, flags, activity, ...modifiers]) => ({
  name,
  loop: !!(flags & 1),
  additive: !!(flags & 2),
  activity,
  modifiers
});

export function createModelMetadata(fetcher = (...args) => fetch(...args)) {
  const files = new Map();
  const load = file => {
    if (!files.has(file)) {
      const request = fetcher(new URL('./assets/model-metadata/' + file, import.meta.url))
        .then(response => (response.ok ? response.json() : {}))
        .catch(() => {
          files.delete(file);
          return {};
        });
      files.set(file, request);
    }
    return files.get(file);
  };
  return {
    particles: () => load('particles.json'),
    // The model an arcana's part really is: 'arcana:spectre:body', 'arcana:spectre:head'.
    async arcanaPart(itemId) {
      const [, hero, part] = /^arcana:(\w+):(\w+)$/.exec(itemId ?? '') ?? [];
      return hero ? ((await load('arcanas.json'))[hero]?.[part] ?? null) : null;
    },
    async model(path) {
      if (!known.test(path)) return null;
      const row = (await load(modelMetadataFile(path)))[path];
      if (!row) return null;
      return {
        attachments: Object.fromEntries(Object.entries(row.attachments ?? {}).map(([k, v]) => [k, attachment(v)])),
        sequences: (row.sequences ?? []).map(sequence),
        activities: row.activities ?? []
      };
    }
  };
}
