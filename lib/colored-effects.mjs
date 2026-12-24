import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { compiled } from './vpk.mjs';
import { heroEyes } from './hero-eyes.mjs';
import { dropsEyes, isCourierEyes, NO_EFFECT, ownColor, takesEyes } from '../public/particles/courier-eyes.mjs';
const plain = name => name.replace(/_c$/, '');
// Content addresses include the root as well as RGB: different effects can
// share child particles without sharing a recolored copy of those children.
// eyes: the hero's own points for an eye gem, null for a hero without eyes.
export function coloredEffectTree(store, effect, eyes) {
  const root = compiled(effect.particle),
    closure = store.closure([root]);
  const essential = closure.missing.filter(n => /\.(vpcf|vsnap|vmdl|vmesh)_c$/i.test(n));
  if (essential.length) throw Error('Missing colored effect dependencies: ' + essential.join(', '));
  const hash = createHash('sha256')
    .update('particle-recolor-v10-eyes')
    .update(root)
    .update(JSON.stringify([effect.color ?? null, effect.scope === 'hero']))
    .update(JSON.stringify(eyes ?? (eyes === null ? 'none' : '')));
  for (const [name, bytes] of [...closure.files].sort(([a], [b]) => a.localeCompare(b)))
    hash.update(name).update(bytes);
  const prefix =
      'harlord/fx_' +
      (effect.color ? 'rgb_' + effect.color.join('_') : 'hero') +
      '_' +
      hash.digest('hex').slice(0, 24) +
      '/',
    paths = {};
  for (const name of closure.files.keys()) paths[plain(name)] = prefix + plain(name).replace(/^harlord\//, '');
  if (effect.scope === 'hero' && dropsEyes(root))
    for (const name of [...closure.files.keys()])
      if (isCourierEyes(name)) {
        closure.files.delete(name);
        paths[plain(name)] = NO_EFFECT;
      }
  return { files: closure.files, paths, root: paths[plain(root)], color: effect.color };
}
export async function scopeColoredEffects(builder, selection) {
  const rows = Array.isArray(selection) ? selection : [selection];
  if (
    !rows.some(row =>
      (row.effects ?? [row.effect]).some(
        e =>
          e?.particle &&
          (e.color || ownColor(e.particle) || (e.scope === 'hero' && (takesEyes(e.particle) || dropsEyes(e.particle))))
      )
    )
  )
    return null;
  const clones = new Map(),
    trees = new Map(),
    output = path.join(builder.root, 'output');
  fs.mkdirSync(output, { recursive: true });
  const dir = fs.mkdtempSync(path.join(output, 'colored-'));
  try {
    let index = 0;
    const executable = path.resolve(builder.root, builder.config.patcher);
    const capabilities = JSON.parse((await builder.run(executable, ['--capabilities'], { cwd: builder.root })).trim());
    if (!capabilities.particleRecolorV2) throw Error('Patcher lacks particleRecolorV2; update the server patcher');
    const eyes = capabilities.modelAttachmentsV1 ? await heroEyes(builder, rows, dir, executable) : new Map(),
      warnings = [],
      choices = [];
    for (const row of rows) {
      const effects = [];
      for (const effect of row.effects ?? [row.effect]) {
        const found = effect?.scope === 'hero' && takesEyes(effect.particle) ? eyes.get(row.hero.id) : undefined,
          points = found?.points;
        // Without eyes the glow would lie on the ground between the feet.
        if (found === null) {
          warnings.push('У героя ' + row.hero.name + ' нет глаз, самоцвет не поставлен: ' + effect.name);
          continue;
        }
        if (
          !effect?.particle ||
          (!effect.color &&
            !points &&
            !ownColor(effect.particle) &&
            !(effect.scope === 'hero' && dropsEyes(effect.particle)))
        ) {
          effects.push(effect);
          continue;
        }
        const tree = coloredEffectTree(builder.store, effect, points);
        if (!trees.has(tree.root)) {
          const requests = [];
          for (const [name, bytes] of tree.files) {
            const input = path.join(dir, 'in-' + index + path.extname(name)),
              out = path.join(dir, 'out-' + index++ + path.extname(name));
            fs.writeFileSync(input, bytes);
            requests.push({
              input,
              output: out,
              name: compiled(tree.paths[plain(name)]),
              ...(name.endsWith('.vpcf_c') && tree.color ? { color: tree.color } : {}),
              ...(name.endsWith('.vpcf_c') && points ? { attachments: points } : {}),
              ...(name.endsWith('.vpcf_c') && !tree.color && ownColor(effect.particle) ? { ownColor: true } : {})
            });
          }
          const manifest = path.join(dir, 'relocate.json');
          fs.writeFileSync(
            manifest,
            JSON.stringify({ paths: tree.paths, files: requests, recolorParticleTextures: !!tree.color })
          );
          await builder.run(executable, ['--relocate', manifest], { cwd: builder.root, timeout: 240000 });
          for (const request of requests) clones.set(request.name, fs.readFileSync(request.output));
          trees.set(tree.root, true);
        }
        const { color, ...rest } = effect;
        effects.push({ ...rest, particle: tree.root, ...(points ? { eyes: found } : {}) });
      }
      const left = !effects.length && row.effect?.particle;
      choices.push({
        ...row,
        effects,
        effect: effects[0] ?? (left ? { id: 'native-only', particle: null } : row.effect),
        ...(left ? { cosmeticsOnly: true } : {})
      });
    }
    const scoped = Object.create(builder),
      store = Object.create(builder.store);
    scoped.coloredEffectsPrepared = true;
    store.read = name => clones.get(compiled(name)) ?? builder.store.read(name);
    store.has = name => clones.has(compiled(name)) || builder.store.has(name);
    store.closure = (roots, extra = new Map()) => builder.store.closure(roots, new Map([...clones, ...extra]));
    scoped.store = store;
    return { builder: scoped, choices, warnings };
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}
