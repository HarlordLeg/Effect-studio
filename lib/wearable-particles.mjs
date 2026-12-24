import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { parseKv1 } from './default-loadout.mjs';
import { compiled } from './vpk.mjs';
const schemas = new WeakMap();
export function wearableParticleDefinitions(store) {
  if (schemas.has(store)) return schemas.get(store);
  const raw = store.read('scripts/items/items_game.txt');
  let text =
    raw?.[0] === 255 && raw?.[1] === 254
      ? raw.subarray(2).toString('utf16le')
      : (raw?.toString('utf8').replace(/^\uFEFF/, '') ?? '');
  const data = text ? (parseKv1(text).items_game ?? {}) : {};
  const bindings = Object.values(data.attribute_controlled_attached_particles ?? {});
  schemas.set(store, bindings);
  return bindings;
}
// Valve wrote this colour without the world flag: control point 16 became
// "hero position + colour", so the bird changed colour as the hero walked.
const ti8 = 'particles/econ/items/windrunner/wr_ti8_immortal_shoulder/';
export const authoredPointRepairs = {
  [ti8 + 'wr_ti8_crimson_ambients_arcana_alt.vpcf_c']: { point: 16, position: [255, 70, 50] }
};
// The item's value belongs to its own effect. An arcana variant that replaces
// it brings a colour of its own, which must not be painted over.
export function wearablePointPositions(native, source) {
  const sourceName = compiled(source),
    own = [],
    inherited = [];
  for (const p of native?.controlPointPositions ?? []) {
    const replacement = native.particleReplacements?.[compiled(p.particle)];
    if (compiled(p.particle) === sourceName) own.push(p);
    else if (replacement && compiled(replacement) === sourceName) inherited.push({ ...p, keepAuthored: true });
  }
  const repair = authoredPointRepairs[sourceName];
  if (repair && ![...own, ...inherited].some(p => p.point === repair.point))
    inherited.push({ particle: sourceName, ...repair, keepAuthored: true });
  return [...own, ...inherited.filter(p => !own.some(o => o.point === p.point))];
}
// Each wearable gets its own root configuration: a CP attached to the parent
// hero must not silently become a CP on the weapon's local origin.
export async function prepareWearableParticles(builder, choices, dir, executable) {
  const bindings = wearableParticleDefinitions(builder.store),
    files = new Map(),
    requests = [],
    output = [];
  for (const choice of choices) {
    const native = choice.item.nativeOverrides,
      roots = native?.particles ?? [];
    if (!roots.length) {
      output.push(choice);
      continue;
    }
    const scoped = new Map();
    for (const source of roots) {
      const sourceName = compiled(source),
        plain = sourceName.replace(/_c$/, '');
      const alternatives = [
        plain,
        ...Object.entries(native.particleReplacements ?? {})
          .filter(([, v]) => compiled(v) === sourceName)
          .map(([k]) => k.replace(/_c$/, ''))
      ];
      const binding = bindings.find(b => alternatives.includes(b.system));
      const positions = wearablePointPositions(native, sourceName);
      if (!binding && !positions.length) continue;
      const bytes = builder.store.read(sourceName);
      if (!bytes) throw new Error('Не найден родной эффект предмета: ' + sourceName);
      const key = crypto
          .createHash('sha256')
          .update(JSON.stringify([choice.hero.id, choice.item.id, choice.item.model, sourceName, binding, positions]))
          .digest('hex')
          .slice(0, 24),
        name = 'harlord/particles/wearables/' + key + '.vpcf_c',
        input = path.join(dir, 'wearable-binding-' + requests.length + '.vpcf_c'),
        out = input + '.bound.vpcf_c';
      fs.writeFileSync(input, bytes);
      requests.push({
        input,
        output: out,
        name,
        ...(binding ? { binding } : {}),
        ...(positions.length ? { positions } : {}),
        respectEntity: true
      });
      scoped.set(sourceName, name);
    }
    if (!scoped.size) {
      output.push(choice);
      continue;
    }
    const replacements = Object.fromEntries(
      Object.entries(native.particleReplacements ?? {}).map(([a, b]) => [a, scoped.get(compiled(b)) ?? b])
    );
    for (const [a, b] of scoped) replacements[a] = b;
    output.push({
      ...choice,
      item: {
        ...choice.item,
        nativeOverrides: {
          ...native,
          ...(native.heroParticles
            ? { heroParticles: native.heroParticles.map(p => scoped.get(compiled(p)) ?? p) }
            : {}),
          particles: roots.map(p => scoped.get(compiled(p)) ?? p),
          particleReplacements: replacements,
          entries: native.entries.map(e =>
            e.type === 'particle' && scoped.has(e.source) ? { ...e, source: scoped.get(e.source) } : e
          )
        }
      }
    });
  }
  // The same broken roots also travel as plain replacements for an owned item.
  for (const [source, { point, position }] of Object.entries(authoredPointRepairs)) {
    const used = choices.some(({ item: { nativeOverrides: n } }) =>
      [...(n?.entries ?? []).map(e => e.source), ...Object.values(n?.particleReplacements ?? {})].some(
        p => typeof p === 'string' && compiled(p) === source
      )
    );
    const bytes = used && builder.store.read(source);
    if (!bytes) continue;
    const input = path.join(dir, 'wearable-binding-' + requests.length + '.vpcf_c');
    fs.writeFileSync(input, bytes);
    requests.push({
      input,
      output: input + '.bound.vpcf_c',
      name: source,
      positions: [{ particle: source, point, position, keepAuthored: true }]
    });
  }
  if (requests.length) {
    const caps = JSON.parse((await builder.run(executable, ['--capabilities'], { cwd: builder.root })).trim());
    if (requests.some(r => r.positions?.length) && !caps.wearableControlPointPositionsV1)
      throw Error('Пересоберите патчер: требуется wearableControlPointPositionsV1');
    if (requests.some(r => r.positions?.some(p => p.keepAuthored)) && !caps.wearableAuthoredPointsV1)
      throw Error('Пересоберите патчер: требуется wearableAuthoredPointsV1');
    if (!caps.wearableBindingsV1) throw new Error('Обнови патчер: требуется wearableBindingsV1');
    const manifest = path.join(dir, 'wearable-bindings.json');
    fs.writeFileSync(manifest, JSON.stringify({ particles: requests }));
    try {
      await builder.run(executable, ['--global-cosmetics', manifest], { cwd: builder.root, timeout: 240000 });
      for (const row of requests) files.set(row.name, fs.readFileSync(row.output));
    } finally {
      for (const row of requests) {
        fs.rmSync(row.input, { force: true });
        fs.rmSync(row.output, { force: true });
      }
      fs.rmSync(manifest, { force: true });
    }
  }
  return { choices: output, files };
}
