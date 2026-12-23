// How the game's loadout page stages each hero: his light, camera, size and painted backdrop.
//   node tools/build-hero-stages.mjs <pak01_dir.vpk> <work folder>
//   python tools/compose-hero-backdrops.py <work folder>
// Writes public/viewer/assets/hero-stages.json; the second step paints public/viewer/assets/backdrops.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Vpk } from '../lib/vpk.mjs';

const [pak, work] = process.argv.slice(2);
if (!pak || !work) throw Error('Usage: build-hero-stages.mjs <pak01_dir.vpk> <work folder>');
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'),
  vpk = new Vpk(pak),
  text = name => vpk.read(name).toString('latin1');

/** KeyValues as nested objects, keys in lower case; a repeated key keeps its first value. */
function parse(source) {
  const tokens = source.replace(/\/\/[^\n]*/g, '').matchAll(/"((?:[^"\\]|\\.)*)"|([{}])/g),
    top = {},
    stack = [top];
  let key = null;
  for (const [, word, brace] of tokens) {
    if (brace === '{') {
      const block = {},
        parent = stack.at(-1);
      if (!(key in parent)) parent[key] = block;
      stack.push(block);
      key = null;
    } else if (brace === '}') stack.pop();
    else if (key === null) key = word.toLowerCase();
    else {
      const parent = stack.at(-1);
      if (!(key in parent)) parent[key] = word;
      key = null;
    }
  }
  return top;
}
const first = o => Object.values(o)[0];
const files = ['scripts/npc/portraits_full_body_loadout.txt', 'scripts/npc/portraits_showcase.txt'].map(n =>
    first(parse(text(n)))
  ),
  css = text('panorama/styles/hero_loadout_background_images.vcss_c');
const vec = v => {
  const n = String(v ?? '')
    .trim()
    .split(/\s+/)
    .map(Number);
  return n.length >= 3 && n.every(Number.isFinite) ? n.slice(0, 3) : null;
};
const scale = v => Number(v) || 1;

function lighting(e) {
  const angles = vec(e?.portraitlightangles),
    color = vec(e?.portraitlightcolor);
  if (!angles || !color) return null;
  const cam = k => e.cameras?.econ_set_preview?.[k] ?? e.cameras?.default?.[k];
  return {
    light: { angles, color, scale: scale(e.portraitlightscale) },
    ambient: {
      direction: vec(e.portraitambientdirection) ?? [-27.23, -113.79, 24.22],
      color: vec(e.portraitambientcolor) ?? [79, 93, 93],
      scale: scale(e.portraitambientscale)
    },
    shadow: { color: vec(e.portraitshadowcolor) ?? [56, 56, 56], scale: scale(e.portraitshadowscale) },
    camera: {
      position: vec(cam('portraitposition')),
      angles: vec(cam('portraitangles')),
      fov: Number(cam('portraitfov')) || null
    }
  };
}

const defines = Object.fromEntries([...css.matchAll(/@define\s+([\w-]+)\s*:\s*(#[0-9a-f]{6,8})/gi)].map(m => [m[1], m[2]]));
function colour(value) {
  const [name, alpha] = String(value ?? '')
      .split('&')
      .map(s => s.trim()),
    hex = name.startsWith('#') ? name : defines[name];
  if (!hex) return null;
  const n = hex.slice(1).match(/../g).map(h => parseInt(h, 16));
  return [n[0], n[1], n[2], alpha ? parseInt(alpha, 16) : (n[3] ?? 255)];
}
function backdrop(hero) {
  const box = '.' + hero + ' #HeroLoadoutBackgroundImageContainer',
    found = { top: null, bottom: null, image: null, wash: null, opacity: 0.3 };
  for (const chunk of css.split('}')) {
    const [head, body] = chunk.split('{');
    if (!body) continue;
    const selectors = head
        .split(';')
        .at(-1)
        .split(',')
        .map(s => s.trim().replace(/\s+/g, ' ')),
      prop = name => new RegExp('(?:^|;)\\s*' + name + '\\s*:\\s*([^;]+)').exec(body)?.[1].trim();
    if (selectors.includes(box)) {
      const stops = /from\(([^)]*)\).*to\(([^)]*)\)/.exec(prop('background-color') ?? '');
      if (stops) [found.top, found.bottom] = [colour(stops[1]), colour(stops[2])];
    } else if (selectors.includes(box + ' #HeroLoadoutBackgroundImage')) {
      found.image = /"s2r:\/\/(panorama\/images\/[^"]+\.vtex)"/.exec(body)?.[1] ?? found.image;
      found.wash = colour(prop('wash-color')) ?? found.wash;
      found.opacity = Number(prop('opacity') ?? found.opacity);
    }
  }
  return found.top || found.image ? found : null;
}

const ids = new Set(
  files.flatMap(f => Object.keys(f).flatMap(k => /^npc_dota_hero_([a-z_0-9]+)$/.exec(k)?.[1] ?? []))
);
function script(id) {
  const name = 'npc_dota_hero_' + id.replace(/_persona\d$/, ''),
    file = 'scripts/npc/heroes/' + name + '.txt';
  return vpk.has(file) ? (first(parse(text(file)))[name] ?? {}) : null;
}
const stages = {},
  backdrops = {};
fs.mkdirSync(work, { recursive: true });
for (const id of [...ids].sort()) {
  const unit = script(id);
  if (!unit) continue;
  const entry = files.map(f => f['npc_dota_hero_' + id]).find(Boolean),
    light = lighting(entry);
  if (!light) continue;
  stages[id] = { heroScale: scale(unit.loadoutscale ?? unit.modelscale), lighting: light };
  const painted = backdrop(id) ?? backdrop(id.replace(/_persona\d$/, ''));
  if (!painted) continue;
  if (painted.image) {
    const raw = vpk.read(painted.image + '_c'),
      jpeg = raw.subarray(raw.readUInt32LE(0));
    painted.image = jpeg[0] === 0xff && jpeg[1] === 0xd8 ? path.posix.basename(painted.image, '.vtex') + '.jpg' : null;
    if (painted.image) fs.writeFileSync(path.join(work, painted.image), jpeg);
  }
  backdrops[id] = painted;
}
fs.writeFileSync(path.join(root, 'public/viewer/assets/hero-stages.json'), JSON.stringify(stages) + '\n');
fs.writeFileSync(path.join(work, 'backdrops.json'), JSON.stringify(backdrops));
console.log(Object.keys(stages).length + ' stages, ' + Object.keys(backdrops).length + ' backdrops');
