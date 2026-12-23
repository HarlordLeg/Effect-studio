// What the 3D preview must know of every hero's and item's model, read from the game once and published with
// the site, so that effects and items sit where they should even while the server is away:
//   - attachment points and sequences of the models (their MDAT and ASEQ blocks);
//   - items_game.txt: which activities an item switches on, and how its effects are attached
//     (attribute_controlled_attached_particles); which models an arcana puts on the hero.
//   node tools/build-model-metadata.mjs <pak01_dir.vpk> [Source2Viewer-CLI]
// Without the second path only what comes from items_game.txt is written.
// Writes viewer/assets/model-metadata/*.json into public and docs, a file per folder of models.
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { createInterface } from 'node:readline';
import { fileURLToPath } from 'node:url';
import { AssetStore, compiled } from '../lib/vpk.mjs';
import { parseKv1 } from '../lib/default-loadout.mjs';
import { expandedArcanaDefinitions } from '../public/expanded-arcana-definitions.mjs';
import { newArcanaDefinitions } from '../public/new-arcana-definitions.mjs';
import { viewerActivities } from '../lib/viewer-activities.mjs';
import { wearableParticleDefinitions } from '../lib/wearable-particles.mjs';
import { modelMetadataFile } from '../public/viewer/model-metadata.mjs';

const [pak, cli] = process.argv.slice(2);
if (!pak) throw Error('Usage: build-model-metadata.mjs <pak01_dir.vpk> [Source2Viewer-CLI]');
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'),
  store = new AssetStore([pak]),
  models = new Map();
const model = name => {
  if (!models.has(name)) models.set(name, { attachments: {}, sequences: [] });
  return models.get(name);
};
const numbers = line => (line.match(/-?\d+(?:\.\d+)?(?:e-?\d+)?/gi) ?? []).map(v => +Number(v).toFixed(5));

/** Reads the CLI's text dump of one block line by line; the dump of a hero's folder can be tens of megabytes. */
async function dump(prefix, block, read) {
  const child = spawn(cli, ['-i', pak, '-b', block, '--vpk_filepath', prefix, '-e', 'vmdl_c'], {
    stdio: ['ignore', 'pipe', 'ignore']
  });
  let name = null;
  for await (const line of createInterface({ input: child.stdout })) {
    const file = /^\[\d+\/\d+\] (\S+\.vmdl_c)/.exec(line);
    if (file) name = file[1];
    else if (name) read(line, name);
  }
}
function attachmentReader() {
  let depth = null,
    row = null,
    list = null;
  return (line, name) => {
    const indent = /^\t*/.exec(line)[0].length,
      text = line.trim();
    if (/^m_attachments = ?$/.test(text)) return void (depth = indent);
    if (depth === null) return;
    if (indent <= depth && text === ']') return void (depth = row = list = null);
    const field = /^(m_\w+) = ?(.*)$/.exec(text);
    if (field) {
      list = null;
      const [, key, value] = field;
      if (key === 'm_name') row = { name: JSON.parse(value), bones: [], offsets: [], rotations: [] };
      else if (!row) return;
      else if (key === 'm_influenceNames') list = 'bones';
      else if (key === 'm_vInfluenceOffsets') list = 'offsets';
      else if (key === 'm_vInfluenceRotations') list = 'rotations';
      else if (key === 'm_influenceWeights') row.weights = numbers(value);
      else if (key === 'm_nInfluences') row.count = Number(value);
      else if (key === 'm_bIgnoreRotation') {
        const n = Math.max(1, Math.min(4, row.count ?? 1));
        if (row.bones[0])
          model(name).attachments[row.name] = [
            row.bones.slice(0, n),
            row.offsets.slice(0, n),
            row.rotations.slice(0, n),
            (row.weights ?? [1]).slice(0, n),
            value === 'true' ? 1 : 0
          ];
        row = null;
      }
      if (list && value) list = null;
    } else if (list && row) {
      if (list === 'bones') {
        const bone = /^"(.*)",?$/.exec(text);
        if (bone) row.bones.push(bone[1]);
      } else if (/^\[.*\d.*\]/.test(text)) row[list].push(numbers(text));
    }
  };
}
function sequenceReader() {
  let row = null,
    inActivities = false;
  return (line, name) => {
    const text = line.trim(),
      field = /^(m_\w+) = ?(.*)$/.exec(text);
    if (!field) {
      if (inActivities && text === ']') inActivities = false;
      return;
    }
    const [, key, value] = field;
    if (key === 'm_sName') {
      row = { name: JSON.parse(value), loop: false, additive: false, activities: [] };
      model(name).sequences.push(row);
    } else if (!row) return;
    else if (key === 'm_bLooping') row.loop = value === 'true';
    else if (key === 'm_bLegacyDelta') row.additive = value === 'true';
    else if (key === 'm_activityArray') inActivities = !value;
    else if (key === 'm_name' && inActivities) row.activities.push(JSON.parse(value));
    else if (key === 'm_footMotion') row = null;
  };
}

const folders = new Set(
  [...store.archives[0].entries.keys()]
    .filter(n => /^models\/(heroes|items)\/[^/]+\/.*\.vmdl_c$/.test(n))
    .map(n => n.split('/').slice(0, 3).join('/') + '/')
);
const jobs = [...(cli ? folders : [])].flatMap(folder => [
  () => dump(folder, 'MDAT', attachmentReader()),
  () => dump(folder, 'ASEQ', sequenceReader())
]);
await Promise.all(
  Array.from({ length: 6 }, async () => {
    for (let job; (job = jobs.shift());) await job();
  })
);

const files = new Map();
for (const [name, row] of [...models].sort(([a], [b]) => (a < b ? -1 : 1))) {
  const sequences = row.sequences
      .filter(s => s.activities.length)
      .map(s => [s.name, (s.loop ? 1 : 0) + (s.additive ? 2 : 0), ...s.activities]),
    activities = viewerActivities(store, name),
    data = {
      ...(Object.keys(row.attachments).length ? { attachments: row.attachments } : {}),
      ...(sequences.length ? { sequences } : {}),
      ...(activities.length ? { activities } : {})
    };
  const file = modelMetadataFile(name);
  if (!files.has(file)) files.set(file, {});
  if (Object.keys(data).length) files.get(file)[name] = data;
}
const particles = {};
for (const { system, attach_type, attach_entity, control_points } of wearableParticleDefinitions(store))
  if (typeof system === 'string')
    particles[system.replace(/_c$/, '')] = {
      ...(attach_type ? { attach_type } : {}),
      ...(attach_entity ? { attach_entity } : {}),
      ...(control_points ? { control_points } : {})
    };
// The published arcana scenes name the body and the arcana's own item after the stock models they replace.
const raw = store.read('scripts/items/items_game.txt'),
  { items } = parseKv1(raw.toString('utf8').replace(/^\uFEFF/, '')).items_game,
  arcanas = {};
for (const [hero, { itemId, primarySlot }] of Object.entries({
  ...expandedArcanaDefinitions,
  ...newArcanaDefinitions
})) {
  const item = items[itemId],
    body = Object.values(item?.visuals ?? {}).find(
      v => v?.type === 'entity_model' && v.asset === 'npc_dota_hero_' + hero
    )?.modifier,
    slot = item?.item_slot ?? primarySlot;
  arcanas[hero] = {
    ...(body ? { body: compiled(body) } : {}),
    ...(item?.model_player && slot && slot !== 'hero_base' ? { [slot]: compiled(item.model_player) } : {})
  };
}
let bytes = 0;
for (const base of ['public', 'docs']) {
  const directory = path.join(root, base, 'viewer/assets/model-metadata');
  fs.mkdirSync(directory, { recursive: true });
  for (const [file, data] of [...files, ['particles.json', particles], ['arcanas.json', arcanas]]) {
    const text = JSON.stringify(data);
    bytes += text.length;
    fs.writeFileSync(path.join(directory, file), text);
  }
}
console.log(`${models.size} models, ${files.size} files, ${Object.keys(particles).length} effects, ${bytes / 2} bytes`);
