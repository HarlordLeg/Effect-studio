import fs from 'node:fs';
import path from 'node:path';
import { compiled } from './vpk.mjs';
import { eyePoints, takesEyes } from '../public/particles/courier-eyes.mjs';
import { EYE_LEFT, EYE_POINTS, EYE_RIGHT, measuredEyes } from '../public/particles/hero-eyes.mjs';
const face = /head|hair|helm|mask|beard|face/;
// The eyes for the eye gems of each hero: hero id -> { points, donor, place }. points: the hero's point for each of the
// gem's. The worn head item is asked first (donor names its model), then the measured table, then the hero's own points.
// place: points to add to the hero, all but his own. null means that the hero has no eyes.
export async function heroEyes(builder, rows, dir, executable) {
  const heroes = new Map();
  for (const row of rows)
    if ((row.effects ?? [row.effect]).some(e => e?.scope === 'hero' && takesEyes(e.particle)))
      heroes.set(row.hero.id, row.hero);
  const result = new Map(),
    files = [],
    models = [],
    candidates = [];
  if (!heroes.size) return result;
  const write = name => {
      const inputs = [];
      for (const [file, bytes] of builder.store.closure([name]).files)
        if (file === name || file.endsWith('.vmesh_c')) {
          const input = path.join(dir, 'eyes-' + files.length + path.extname(file));
          fs.writeFileSync(input, bytes);
          files.push(input);
          inputs.push(input);
        }
      return inputs;
    },
    manifest = path.join(dir, 'eyes.json'),
    output = path.join(dir, 'eyes-out.json');
  try {
    for (const [id, hero] of heroes) {
      const model = compiled(hero.personaReplacementModel ?? hero.model),
        host = write(model),
        heads = items =>
          items.filter(item => item?.model && face.test(item.slot ?? '')).map(item => compiled(item.model)),
        worn = heads(rows.filter(row => row.hero.id === id).map(row => row.item)),
        donors = [...new Set([...worn, null])].filter(name => name !== model);
      for (const donor of donors) {
        if (donor && !builder.store.read(donor)) continue;
        candidates.push({ id, donor });
        // Points are copied from the model file itself, not from meshes in files of their own.
        models.push(
          donor
            ? { inputs: write(donor).filter(f => f.endsWith('.vmdl_c')), host: host.find(f => f.endsWith('.vmdl_c')) }
            : { inputs: host }
        );
      }
    }
    files.push(manifest, output);
    fs.writeFileSync(manifest, JSON.stringify({ models, output }));
    await builder.run(executable, ['--model-attachments', manifest], { cwd: builder.root });
    const names = JSON.parse(fs.readFileSync(output, 'utf8'));
    for (const [index, { id, donor }] of candidates.entries()) {
      if (result.has(id)) continue;
      const points = eyePoints(names[index]),
        measured = donor ? null : measuredEyes(id);
      if (donor && points)
        result.set(id, {
          points: EYE_POINTS,
          donor,
          place: [
            { name: EYE_LEFT, from: points.attach_eye_l },
            { name: EYE_RIGHT, from: points.attach_eye_r }
          ]
        });
      else if (measured) result.set(id, { points: EYE_POINTS, donor, place: measured });
      else if (points) result.set(id, { points, donor });
    }
    for (const id of heroes.keys()) if (!result.has(id)) result.set(id, null);
    return result;
  } finally {
    for (const file of files) fs.rmSync(file, { force: true });
  }
}
