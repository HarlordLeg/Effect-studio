export const plain = node =>
  !node || typeof node !== 'object'
    ? node
    : Array.isArray(node.value)
      ? node.value.map(plain)
      : node.type === 'Collection'
        ? Object.fromEntries(Object.entries(node.value).map(([k, v]) => [k, plain(v)]))
        : Object.hasOwn(node, 'value')
          ? node.value
          : node;
export const hexRgb = hex => {
  if (!/^#[a-f0-9]{6}$/i.test(hex)) throw Error('Введите цвет в формате #RRGGBB');
  return hex
    .slice(1)
    .match(/../g)
    .map(v => parseInt(v, 16));
};
export function particleTargets(inventory, path, children = false) {
  const map = new Map((inventory.particles ?? []).map(p => [p.path, p])),
    seen = new Set(),
    queue = path === 'all' ? [...map.keys()] : [path];
  while (queue.length) {
    const p = queue.pop();
    if (seen.has(p)) continue;
    if (!map.has(p)) throw Error('Этот эффект больше недоступен');
    seen.add(p);
    if (children) queue.push(...(map.get(p).dependencies ?? []).filter(n => map.has(n)));
  }
  return [...seen];
}
// Some items are drawn by their effects: Templar Assassin's Focal Resonance is a
// blade of light. Item colour reaches them too, except the ones given their own.
export function paintWithItem(inventory, particles, color) {
  const out = clearWithItem(particles);
  for (const { path } of inventory.particles ?? []) if (!out[path]) out[path] = { ...color, withItem: true };
  return out;
}
export function clearWithItem(particles) {
  return Object.fromEntries(Object.entries(particles).filter(([, c]) => !c.withItem));
}
export function particleRecords(inventory, colors) {
  const byPath = new Map((inventory.particles ?? []).map(p => [p.path, p]));
  return Object.entries(colors).map(([path, c]) => {
    const info = byPath.get(path);
    if (!info) throw Error('Эффект больше недоступен');
    return {
      path,
      sha256: info.sha256,
      edits: [{ op: 'color', path: ['m_ConstantColor'], value: hexRgb(c.hex), brightness: c.brightness ?? 1 }]
    };
  });
}
export function materialTintEdits(description, rgb, brightness = 1) {
  const edits = [];
  for (const [i, row] of (description.tree?.value?.m_vectorParams?.value ?? []).entries()) {
    if (row.value?.m_name?.value !== 'g_vColorTint') continue;
    const value = row.value.m_value?.value,
      keys = Array.isArray(value)
        ? ['0', '1', '2']
        : value && Object.hasOwn(value, 'x')
          ? ['x', 'y', 'z']
          : ['r', 'g', 'b'];
    keys.forEach((k, c) => {
      if (value?.[k])
        edits.push({
          op: 'set',
          path: ['m_vectorParams', String(i), 'm_value', k],
          value: (rgb[c] / 255) * brightness
        });
    });
  }
  return edits;
}
export function selectCast(clips, scene = {}) {
  const activities = scene.activities ?? [];
  let i = clips.findIndex(c =>
    activities.some(a => c.activity === a.asset && (!a.modifier || c.modifiers?.includes(a.modifier)))
  );
  if (i < 0) i = clips.findIndex(c => /^ACT_DOTA_CAST_ABILITY/.test(c.activity ?? ''));
  if (i < 0) i = clips.findIndex(c => /cast|ability|spell/i.test(c.name ?? ''));
  return i;
}
export function castOptions(clips) {
  const counts = new Map();
  return clips.flatMap((c, index) => {
    const m = /ACT_DOTA_CAST_ABILITY_(\d+)/.exec(c.activity ?? ''),
      cast = m || /cast|ability|spell/i.test(c.name ?? '');
    if (!cast) return [];
    const base = m ? 'Каст ' + m[1] : 'Каст',
      n = (counts.get(base) ?? 0) + 1;
    counts.set(base, n);
    return [{ index, label: base + (n > 1 ? ' · вариант ' + n : '') }];
  });
}
export function mergeResources(...groups) {
  const out = new Map();
  for (const resources of groups) for (const r of resources) out.set(r.path, r);
  return [...out.values()];
}
