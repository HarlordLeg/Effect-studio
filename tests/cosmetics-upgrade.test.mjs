import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { AssetStore, packVpk, Vpk } from '../lib/vpk.mjs';
import { cosmeticCatalog, cosmeticChoices, applyCosmetics, buildCosmeticsOnly } from '../lib/global-cosmetics.mjs';
import { finishCosmeticPackage } from '../lib/cosmetic-terrain.mjs';
import { cosmeticClosure } from '../lib/cosmetic-resources.mjs';
import { Builder } from '../lib/build.mjs';
import { EditorBuildService } from '../lib/editor/build-service.mjs';
import { digest } from '../lib/editor/project-service.mjs';
import { testerRecolorRoute } from '../lib/tester/recolor.mjs';
const bytes = tag => {
  const b = Buffer.alloc(16);
  b.writeUInt32LE(16);
  b.writeUInt32LE(8, 8);
  b[6] = tag;
  return b;
};
function fixture() {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'des-cosmetics-upgrade-')),
    map = new Map();
  for (const n of ['base', 'base_fly', 'style0', 'style1', 'hero1', 'hero2'])
    map.set('models/' + n + '.vmdl_c', bytes(n.length));
  for (const n of ['ground', 'flying', 'style1', 'emblem', 'lava'])
    map.set('particles/' + n + '.vpcf_c', bytes(n.length));
  map.set('particles/ui_mouseactions/selected_ring.vpcf_c', bytes(9));
  map.set('particles/econ/attack/attack_modifier_empty.vpcf_c', bytes(2));
  const game = `"items_game" { "attribute_controlled_attached_particles" { "206" { "system" "particles/ground.vpcf" "attach_type" "point_follow" "attachment" "attach_eye_m" } "631" { "system" "particles/style1.vpcf" "attach_type" "absorigin_follow" "control_points" { "0" { "control_point_index" "0" "attach_type" "point_follow" "attachment" "attach_eye_l" } "1" { "control_point_index" "1" "attach_type" "point_follow" "attachment" "attach_eye_r" } } } } "items" {
"1" { "name" "Default Courier" "baseitem" "1" "item_slot" "courier" "visuals" { "a" { "type" "courier" "asset" "radiant" "modifier" "models/base.vmdl" } "b" { "type" "courier_flying" "asset" "radiant" "modifier" "models/base_fly.vmdl" } } }
"2" { "name" "Onibi test" "item_slot" "courier" "visuals" { "styles" { "0" { "skin" "0" } "1" { "skin" "1" } } "a" { "type" "courier" "asset" "radiant" "modifier" "models/style0.vmdl" "style" "0" } "b" { "type" "courier_flying" "asset" "radiant" "modifier" "models/style0.vmdl" "style" "0" } "c" { "type" "courier" "asset" "radiant" "modifier" "models/style1.vmdl" "style" "1" } "d" { "type" "courier_flying" "asset" "radiant" "modifier" "models/style1.vmdl" "style" "1" } "p" { "type" "particle_create" "modifier" "particles/ground.vpcf" "ground_courier_only" "1" "radiant_only" "1" "style" "0" } "q" { "type" "particle_create" "modifier" "particles/flying.vpcf" "flying_courier_only" "1" "style" "0" } "r" { "type" "particle_create" "modifier" "particles/style1.vpcf" "style" "1" } } }
"3" { "name" "Global emblem" "item_slot" "emblem" "visuals" { "a" { "type" "particle_create" "modifier" "particles/emblem.vpcf" } } }
"4" { "name" "Reef terrain" "item_slot" "terrain" "visuals" { "a" { "type" "map_override" "asset" "maps/dota.vmap" "modifier" "maps/dota_reef.vmap" } } }
"10478" { "name" "Lava Baby Roshan" "item_slot" "courier" "visuals" { "a" { "type" "courier" "asset" "radiant" "modifier" "models/style0.vmdl" } } }
"20" { "name" "Default Ward" "baseitem" "1" "item_slot" "ward" "visuals" { "a" { "type" "entity_model" "asset" "observer" "modifier" "models/base.vmdl" } } }
"21" { "name" "Wardcore test" "item_slot" "ward" "visuals" { "a" { "type" "entity_model" "asset" "observer" "modifier" "models/style1.vmdl" } "b" { "type" "particle" "asset" "particles/ground.vpcf" "modifier" "particles/flying.vpcf" } "c" { "type" "particle" "asset" "particles/ground.vpcf" "modifier" "particles/style1.vpcf" } } }
"18713" { "name" "Aghanim Shader" "item_slot" "map_effect" "visuals" { "a" { "type" "map_effect" "asset" "map_shader" "modifier" "materials/dev/test.vmat" } } }
"18571" { "name" "Aghanim Attacks" "visuals" { "a" { "type" "particle" "asset" "particles/econ/attack/attack_modifier_empty.vpcf" "modifier" "particles/emblem.vpcf" } } }
"23" { "name" "Shader test" "item_slot" "map_effect" "visuals" { "a" { "type" "map_effect" "asset" "map_shader" "modifier" "materials/dev/test.vmat" } "b" { "type" "map_effect" "asset" "portrait_shader" "modifier" "materials/dev/test_ui.vmat" } } }
"22" { "name" "HUD test" "item_slot" "hud_skin" }
"12148" { "name" "Mystery courier" "item_slot" "courier" }
"13791" { "name" "Broken versus" "item_slot" "versus_screen" }
} }`;
  map.set('materials/dev/deferred_post_process.vmat_c', bytes(4));
  map.set('materials/dev/test.vmat_c', bytes(5));
  map.set('scripts/items/items_game.txt', Buffer.from(game));
  fs.writeFileSync(path.join(root, 'game.vpk'), packVpk(map));
  const requests = [];
  const builder = {
    root,
    config: { patcher: 'patcher' },
    catalog: {
      heroes: [
        { id: 'a', model: 'models/hero1.vmdl_c' },
        { id: 'b', model: 'models/hero2.vmdl_c' }
      ],
      effects: [{ id: 'lava', name: 'Lava', courier: true, particle: 'particles/lava.vpcf' }]
    },
    store: new AssetStore([path.join(root, 'game.vpk')]),
    run: async (_, args) => {
      if (args[0] === '--capabilities') return JSON.stringify({ globalCosmeticsV1: true, cosmeticShaderRgbV1: true });
      const req = JSON.parse(fs.readFileSync(args[1]));
      requests.push({ command: args[0], req });
      for (const row of [...(req.files ?? []), ...(req.models ?? []), ...(req.particles ?? [])])
        fs.copyFileSync(row.input, row.output);
      return '{}';
    }
  };
  return { root, builder, requests };
}
test('courier styles select actual models, skins and form-specific ambient particles; custom FX are namespaced', async () => {
  const f = fixture();
  try {
    const catalog = cosmeticCatalog(f.builder),
      item = catalog.items.find(i => i.id === '2');
    assert.equal(item.name, 'Onibi test');
    assert.equal(item.styles.length, 2);
    assert.deepEqual(item.styles[0].entries.find(e => e.kind === 'courier').particles, ['particles/ground.vpcf_c']);
    assert.deepEqual(item.styles[0].entries.find(e => e.kind === 'courier_flying').particles, [
      'particles/flying.vpcf_c'
    ]);
    assert.ok(!catalog.items.some(i => ['12148', '13791'].includes(i.id)));
    const choice = cosmeticChoices(f.builder, [{ id: '2', styleId: '1', effectIds: ['lava'] }])[0];
    assert.equal(choice.skin, 1);
    assert.ok(choice.entries.every(e => e.source === 'models/style1.vmdl_c'));
    const files = new Map();
    await applyCosmetics(f.builder, [choice], files, f.root, 'patcher', {});
    assert.ok(files.has('harlord/particles/lava.vpcf_c'));
    const models = f.requests.find(r => r.command === '--global-cosmetics').req.models;
    assert.equal(models.length, 2);
    assert.ok(
      models.every(
        r =>
          r.skin === 1 &&
          r.particles.includes('harlord/particles/style1.vpcf') &&
          r.particles.includes('harlord/particles/lava.vpcf')
      )
    );
    const native = f.requests.find(r => r.command === '--global-cosmetics').req.particles;
    assert.equal(native[0].binding.control_points['1'].attachment, 'attach_eye_r');
    assert.equal(native[0].name, 'harlord/particles/style1.vpcf_c');
    assert.ok(files.has(native[0].name));
    assert.throws(() => cosmeticChoices(f.builder, [{ id: '2', styleId: '999' }]));
    assert.throws(() => cosmeticChoices(f.builder, [{ id: '2', effectIds: ['unknown'] }]));
  } finally {
    fs.rmSync(f.root, { recursive: true, force: true });
  }
});
test('emblem attaches to selection ring, preserves heroes and ignores per-hero narrowing', async () => {
  const f = fixture();
  try {
    const choice = cosmeticChoices(f.builder, [{ id: '3', heroIds: ['a'] }])[0];
    assert.equal(choice.needsHero, false);
    const files = new Map();
    await applyCosmetics(f.builder, [choice], files, f.root, 'patcher', {});
    const request = f.requests.find(r => r.command === '--global-cosmetics').req;
    assert.equal(request.models.length, 0);
    assert.deepEqual(request.particles[0].appendChildren, ['particles/emblem.vpcf']);
    assert.equal(request.particles[0].name, 'particles/ui_mouseactions/selected_ring.vpcf_c');
    assert.ok(files.has(request.particles[0].name));
    assert.ok(![...files.keys()].some(n => n.startsWith('models/')));
  } finally {
    fs.rmSync(f.root, { recursive: true, force: true });
  }
});
test('missing legacy texture aliases resolve to verified bytes; optional texture absence does not hide missing particles', () => {
  const warnings = [],
    name = 'materials/particles/light_flare/light_glow_01.vtex_c',
    builder = {
      store: {
        read: n => (n === name.replace('materials/particles/', 'materials/particle/') ? Buffer.from('verified') : null),
        closure: () => ({ files: new Map(), missing: [name] })
      }
    };
  assert.equal(cosmeticClosure(builder, [], new Map(), warnings).get(name).toString(), 'verified');
  builder.store.read = () => null;
  cosmeticClosure(builder, [], new Map(), warnings);
  assert.equal(warnings.length, 1);
  builder.store.closure = () => ({ files: new Map(), missing: ['particles/missing.vpcf_c'] });
  assert.throws(() => cosmeticClosure(builder, []), /missing.vpcf/);
});
test('prepared terrain is detected after catalog creation and downloads as ZIP with separate maps/dota.vpk', async () => {
  const f = fixture();
  try {
    assert.equal(cosmeticCatalog(f.builder).items.find(i => i.id === '4').available, false);
    const dest = path.join(f.root, 'data/cosmetic-templates/terrain/4/maps/dota.vpk');
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.writeFileSync(dest, packVpk(new Map([['maps/dota.vmap_c', bytes(1)]])));
    assert.equal(cosmeticCatalog(f.builder).items.find(i => i.id === '4').available, true);
    const choices = cosmeticChoices(f.builder, [{ id: '4' }]),
      job = { id: 'terrain', filename: 'pak12_dir.vpk' };
    await buildCosmeticsOnly(f.builder, choices, job);
    assert.equal(job.packageType, 'terrain-zip');
    assert.equal(job.filename, 'pak12_dir.zip');
    assert.ok(!('_terrain' in job));
    const zip = fs.readFileSync(job.file),
      names = [];
    for (let at = 0; zip.readUInt32LE(at) === 0x04034b50;) {
      const len = zip.readUInt16LE(at + 26),
        extra = zip.readUInt16LE(at + 28),
        size = zip.readUInt32LE(at + 18);
      names.push(zip.toString('utf8', at + 30, at + 30 + len));
      at += 30 + len + extra + size;
    }
    assert.deepEqual(names, ['pak12_dir.vpk', 'maps/dota.vpk', 'INSTALL.txt']);
    assert.ok(zip.includes(Buffer.from('Установка ландшафта Dota 2')));
    assert.ok(zip.includes(Buffer.from('https://github.com/h6rd/Dota2PornFx/releases/tag/terrains')));
  } finally {
    fs.rmSync(f.root, { recursive: true, force: true });
  }
});

test('Lava Roshan recovers legacy particle absent from visual modifiers', async () => {
  const f = fixture();
  try {
    const choice = cosmeticChoices(f.builder, [{ id: '10478' }])[0];
    assert.deepEqual(choice.ambient, ['particles/ground.vpcf_c']);
    const files = new Map();
    await applyCosmetics(f.builder, [choice], files, f.root, 'patcher', {});
    const req = f.requests.find(r => r.command === '--global-cosmetics').req;
    assert.equal(req.particles[0].binding.attachment, 'attach_eye_m');
    assert.deepEqual(req.models[0].particles, ['harlord/particles/ground.vpcf']);
  } finally {
    fs.rmSync(f.root, { recursive: true, force: true });
  }
});
test('Wardcore preserves destruction variants and attaches colored courier effects', async () => {
  const f = fixture();
  try {
    const item = cosmeticCatalog(f.builder).items.find(i => i.id === '21');
    assert.equal(item.styles.length, 2);
    assert.ok(item.styles.every(s => s.available));
    assert.throws(() => cosmeticChoices(f.builder, [{ id: '21', effectIds: ['unknown'] }]), /effect/);
    const choice = cosmeticChoices(f.builder, [
      { id: '21', styleId: item.styles[1].id, effectIds: ['lava'], courierColor: [20, 40, 250] }
    ])[0];
    assert.equal(choice.entries.find(e => e.target === 'particles/ground.vpcf_c').source, 'particles/style1.vpcf_c');
    const files = new Map();
    await applyCosmetics(f.builder, [choice], files, f.root, 'patcher', {});
    assert.ok(files.has('harlord/particles/courier_rgb_20_40_250/lava.vpcf_c'));
    const req = f.requests.find(r => r.command === '--global-cosmetics').req;
    assert.ok(req.models.every(m => m.particles.includes('harlord/particles/courier_rgb_20_40_250/lava.vpcf')));
    assert.ok(files.has('particles/ground.vpcf_c'));
    assert.throws(() => cosmeticChoices(f.builder, [{ id: '21', courierColor: [-1, 0, 0] }]), /RGB/);
  } finally {
    fs.rmSync(f.root, { recursive: true, force: true });
  }
});
test('HUD templates refresh catalog and pack verified original replacement paths', async () => {
  const f = fixture();
  try {
    assert.equal(cosmeticCatalog(f.builder).items.find(i => i.id === '22').available, false);
    const file = path.join(f.root, 'data/cosmetic-templates/hud/22.vpk');
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, packVpk(new Map([['panorama/styles/hud/hud_reborn.vcss_c', bytes(7)]])));
    assert.equal(cosmeticCatalog(f.builder).items.find(i => i.id === '22').available, true);
    const choices = cosmeticChoices(f.builder, [{ id: '22' }]),
      files = new Map();
    await applyCosmetics(f.builder, choices, files, f.root, 'patcher', {});
    assert.deepEqual(files.get('panorama/styles/hud/hud_reborn.vcss_c'), bytes(7));
    fs.writeFileSync(file, packVpk(new Map([['scripts/items/items_game.txt', Buffer.from('bad')]])));
    await assert.rejects(applyCosmetics(f.builder, choices, new Map(), f.root, 'patcher', {}), /HUD/);
  } finally {
    fs.rmSync(f.root, { recursive: true, force: true });
  }
});

test('missing auxiliary portrait shader does not block verified map shader and is disclosed', async () => {
  const f = fixture();
  try {
    const choice = cosmeticChoices(f.builder, [{ id: '23' }])[0];
    assert.equal(choice.entries.length, 1);
    const files = new Map(),
      job = {};
    await applyCosmetics(f.builder, [choice], files, f.root, 'patcher', job);
    assert.deepEqual(files.get('materials/dev/deferred_post_process.vmat_c'), bytes(5));
    assert.ok(job.warnings.some(w => w.includes('портрета')));
  } finally {
    fs.rmSync(f.root, { recursive: true, force: true });
  }
});

test('courier RGB is validated and recolors only isolated copies of the extra effect closure', async () => {
  const f = fixture();
  try {
    const choices = cosmeticChoices(f.builder, [{ id: '2', effectIds: ['lava'], courierColor: [20, 40, 250] }]);
    const packed = new Map();
    await applyCosmetics(f.builder, choices, packed, f.root, 'patcher', {});
    const requests = f.requests.filter(r => r.command === '--relocate').flatMap(r => r.req.files);
    const colored = requests.filter(r => r.color);
    assert.ok(colored.length > 0);
    assert.ok(colored.every(r => r.color.join(',') === '20,40,250' && r.name.includes('courier_rgb_20_40_250')));
    assert.ok(!requests.filter(r => !r.name.includes('courier_rgb_')).some(r => r.color));
    assert.throws(() => cosmeticChoices(f.builder, [{ id: '2', courierColor: [256, 0, 0] }]), /RGB/);
  } finally {
    fs.rmSync(f.root, { recursive: true, force: true });
  }
});

function unzip(bytes) {
  const files = new Map();
  for (let at = 0; bytes.readUInt32LE(at) === 0x04034b50;) {
    const length = bytes.readUInt16LE(at + 26),
      extra = bytes.readUInt16LE(at + 28),
      size = bytes.readUInt32LE(at + 18),
      start = at + 30 + length + extra;
    files.set(bytes.toString('utf8', at + 30, at + 30 + length), bytes.subarray(start, start + size));
    at = start + size;
  }
  return files;
}
test('shared recolor build returns a ZIP with edited gear, terrain and a separate attack layer', async () => {
  const f = fixture();
  try {
    const builder = Object.setPrototypeOf(f.builder, Builder.prototype);
    fs.writeFileSync(path.join(f.root, 'patcher'), 'fixture');
    const hero = builder.catalog.heroes[0],
      model = 'models/heroes/a/hat.vmdl_c',
      material = 'materials/dev/test.vmat_c';
    hero.defaultSlotModels = { head: model };
    hero.items = [{ id: 'hat', slot: 'head', model: 'models/style1.vmdl_c' }];
    const terrain = packVpk(new Map([['maps/dota.vmap_c', bytes(1)]]));
    const dest = path.join(f.root, 'data/cosmetic-templates/terrain/4/maps/dota.vpk');
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.writeFileSync(dest, terrain);
    const run = builder.run;
    builder.run = async (exe, args, opts) =>
      args[0] === '--capabilities'
        ? JSON.stringify({ version: '1.1.0', legacyRaw: true, modelOnly: true, globalCosmeticsV1: true })
        : run(exe, args, opts);
    const editorBuilds = new EditorBuildService(builder);
    editorBuilds.materials.apply = async () => bytes(19);
    const payload = {
      vpkNumber: 47,
      cosmetics: [{ id: '4' }, { id: '18571:attack' }],
      selections: [
        {
          heroId: 'a',
          itemId: 'hat',
          slot: 'head',
          recolor: {
            resources: [
              {
                path: material,
                sha256: digest(builder.store.read(material)),
                edits: [{ op: 'set', path: ['x'], value: 1 }]
              }
            ]
          }
        }
      ]
    };
    let response;
    const request = (method, route) =>
      testerRecolorRoute({
        req: { method },
        res: {},
        url: new URL('https://example.test/api/recolor/' + route),
        context: { builder, editorBuilds },
        owner: 'owner',
        prefix: '/api/recolor/',
        body: async () => payload,
        json: (_, code, result) => {
          response = { code, result };
        }
      });
    await request('POST', 'build');
    assert.equal(response.code, 202);
    const { id } = response.result;
    await editorBuilds.queue;
    await request('GET', 'jobs/' + id);
    assert.equal(response.result.status, 'ready', response.result.error);
    assert.equal(response.result.filename, 'pak47_dir.zip');
    assert.equal(response.result.packageType, 'cosmetics-zip');
    const job = editorBuilds.jobs.get(id),
      files = unzip(fs.readFileSync(job.file));
    assert.deepEqual([...files.keys()], ['pak47_dir.vpk', 'pak48_dir.vpk', 'maps/dota.vpk', 'INSTALL.txt']);
    assert.deepEqual(files.get('maps/dota.vpk'), terrain);
    assert.deepEqual(fs.readdirSync(path.dirname(job.file)), ['pak47_dir.zip']);
    const inspect = name => {
      const file = path.join(f.root, name);
      fs.writeFileSync(file, files.get(name));
      return new Vpk(file);
    };
    const main = inspect('pak47_dir.vpk'),
      attack = inspect('pak48_dir.vpk');
    assert.ok(main.has(model));
    assert.deepEqual(main.read(material), bytes(19));
    assert.ok(attack.has('particles/econ/attack/attack_modifier_empty.vpcf_c'));
    assert.ok(!attack.has(model));
  } finally {
    fs.rmSync(f.root, { recursive: true, force: true });
  }
});
test('RGB attack layer is isolated from main cosmetics and ZIP contains two distinct VPKs plus Russian instructions', async () => {
  const f = fixture();
  try {
    const choices = cosmeticChoices(f.builder, [
        { id: '21', effectIds: ['lava'] },
        { id: '18571:attack', color: [30, 80, 220] }
      ]),
      job = { id: 'layers', filename: 'pak99_dir.vpk' };
    await buildCosmeticsOnly(f.builder, choices, job);
    assert.equal(job.status, 'ready');
    assert.equal(job.packageType, 'cosmetics-zip');
    assert.ok(!('_attackVpk' in job));
    const files = unzip(fs.readFileSync(job.file));
    assert.deepEqual([...files.keys()], ['pak99_dir.vpk', 'pak98_dir.vpk', 'INSTALL.txt']);
    assert.ok(files.get('INSTALL.txt').includes(Buffer.from('Атаки эмблем')));
    const main = path.join(f.root, 'main.vpk'),
      attack = path.join(f.root, 'attack.vpk');
    fs.writeFileSync(main, files.get('pak99_dir.vpk'));
    fs.writeFileSync(attack, files.get('pak98_dir.vpk'));
    assert.ok(new Vpk(main).entries.has('models/base.vmdl_c'));
    assert.ok(!new Vpk(attack).entries.has('models/base.vmdl_c'));
    assert.ok(!new Vpk(main).entries.has('particles/econ/attack/attack_modifier_empty.vpcf_c'));
    assert.ok(new Vpk(attack).entries.has('particles/econ/attack/attack_modifier_empty.vpcf_c'));
    const tinted = f.requests
      .filter(r => r.command === '--relocate')
      .flatMap(r => r.req.files)
      .filter(r => r.color);
    assert.ok(tinted.some(r => r.color.join(',') === '30,80,220'));
    assert.ok(!tinted.some(r => r.name.endsWith('/lava.vpcf_c')));
    assert.throws(() => cosmeticChoices(f.builder, [{ id: '18571:attack', color: [256, 0, 0] }]), /RGB/);
  } finally {
    fs.rmSync(f.root, { recursive: true, force: true });
  }
});
test('Aghanim shader accepts RGB only for the supported shader and gates the native capability', async () => {
  const f = fixture();
  try {
    const choices = cosmeticChoices(f.builder, [{ id: '18713', color: [50, 100, 200] }]);
    await applyCosmetics(f.builder, choices, new Map(), f.root, 'patcher', {});
    const request = f.requests.find(r => r.command === '--cosmetic-shader-rgb');
    assert.deepEqual(request.req.files[0].color, [50, 100, 200]);
    assert.equal(request.req.files[0].name, 'materials/dev/deferred_post_process.vmat_c');
    assert.throws(() => cosmeticChoices(f.builder, [{ id: '23', color: [1, 2, 3] }]), /RGB/);
    const originalRun = f.builder.run;
    f.builder.run = async (exe, args, options) =>
      args[0] === '--capabilities' ? JSON.stringify({ globalCosmeticsV1: true }) : originalRun(exe, args, options);
    await assert.rejects(applyCosmetics(f.builder, choices, new Map(), f.root, 'patcher', {}), /cosmeticShaderRgbV1/);
  } finally {
    fs.rmSync(f.root, { recursive: true, force: true });
  }
});
test('weather-only packaging ships the map without an empty placeholder VPK', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'des-packaging-'));
  try {
    const main = path.join(root, 'pak21_dir.vpk');
    fs.writeFileSync(main, Buffer.from('stub'));
    const job = { file: main, filename: 'pak21_dir.vpk', _weatherDetails: ['Погода: x'], _emptyMain: true };
    finishCosmeticPackage(job, Buffer.from('terrain'));
    const files = unzip(fs.readFileSync(job.file));
    assert.deepEqual([...files.keys()].sort(), ['INSTALL.txt', 'maps/dota.vpk']);
    assert.equal(files.get('maps/dota.vpk').toString(), 'terrain');
    assert.equal(job._emptyMain, undefined);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});
test('attack packaging preserves a separate terrain map too', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'des-packaging-'));
  try {
    const main = path.join(root, 'pak01_dir.vpk'),
      attack = path.join(root, 'attacks.vpk');
    fs.writeFileSync(main, Buffer.from('main'));
    fs.writeFileSync(attack, Buffer.from('attack'));
    const job = { file: main, filename: 'pak01_dir.vpk', _attackVpk: attack };
    finishCosmeticPackage(job, Buffer.from('terrain'));
    const files = unzip(fs.readFileSync(job.file));
    assert.equal(files.get('maps/dota.vpk').toString(), 'terrain');
    assert.equal(files.get('pak01_dir.vpk').toString(), 'main');
    assert.equal(files.get('pak02_dir.vpk').toString(), 'attack');
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});
