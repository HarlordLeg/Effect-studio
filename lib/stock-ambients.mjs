import fs from 'node:fs';
import path from 'node:path';
import { compiled, references } from './vpk.mjs';
// The game still wears the stock item in a slot whose model file we replace, so
// it also starts that item's own ambient: Ember's sword flames burned on top of
// nunchaku. A stock ambient goes silent when its model is replaced, unless
// something that is still shown needs the same file.
export function obsoleteStockAmbients(heroes, choices, packed) {
  const obsolete = new Set();
  for (const id of new Set(choices.filter(c => c.hero && !c.hero.isPersona && !c.stance).map(c => c.hero.id))) {
    const own = choices.filter(c => c.hero?.id === id && c.item),
      stock = (heroes.find(h => h.id === id)?.items ?? []).filter(
        i => i.isDefault && i.model && i.nativeOverrides?.particles?.length
      );
    const worn = i => own.some(c => c.item.id === i.id || (c.item.model && compiled(c.item.model) === compiled(i.model))),
      replaced = i => packed.has(compiled(i.model)) && !worn(i);
    const kept = new Set(stock.filter(i => !replaced(i)).flatMap(i => i.nativeOverrides.particles.map(compiled)));
    for (const item of stock.filter(replaced))
      for (const name of item.nativeOverrides.particles.map(compiled)) if (!kept.has(name)) obsolete.add(name);
  }
  if (!obsolete.size) return [];
  const used = new Set();
  for (const [name, bytes] of packed)
    if (/\.(?:vpcf|vmdl)_c$/.test(name)) for (const ref of references(bytes)) used.add(compiled(ref));
  return [...obsolete].filter(name => !packed.has(name) && !used.has(name)).sort();
}
export async function muteStockAmbients(builder, choices, packed, targets, roots, dir, executable, job) {
  const names = obsoleteStockAmbients(builder.catalog?.heroes ?? [], choices, packed).filter(n => builder.store.has(n));
  if (!names.length) return;
  const caps = JSON.parse((await builder.run(executable, ['--capabilities'], { cwd: builder.root })).trim());
  if (!caps.particleSuppressionV1) throw new Error('Обнови патчер: требуется particleSuppressionV1');
  const work = fs.mkdtempSync(path.join(dir, 'stock-ambients-'));
  try {
    const files = names.map((name, i) => {
      const input = path.join(work, i + '.vpcf_c');
      fs.writeFileSync(input, builder.store.read(name));
      return { name, input, output: input + '.out' };
    });
    const manifest = path.join(work, 'request.json');
    fs.writeFileSync(manifest, JSON.stringify({ files }));
    await builder.run(executable, ['--suppress-particles', manifest], { cwd: builder.root });
    const outputs = files.map(f => [f.name, fs.readFileSync(f.output)]);
    for (const [name, bytes] of outputs) {
      packed.set(name, bytes);
      targets.add(name);
      if (!roots.includes(name)) roots.push(name);
    }
    job.mutedStockAmbients = names;
  } finally {
    fs.rmSync(work, { recursive: true, force: true });
  }
}
