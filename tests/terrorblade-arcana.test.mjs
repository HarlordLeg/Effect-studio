import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {
  terrorbladeArcanaChoice,
  hasTerrorbladeArcana,
  arcanaStyles,
  applyTerrorbladeActivities,
  prepareTerrorbladeArcana,
  mergeArcanaFiles,
  terrorbladeHeadFiles,
  suppressTerrorbladeBaseBlades,
  arcanaSourceColor,
  isTerrorWaveParticle,
  rictusIcons,
  applyTerrorbladeIcons,
  finalizeTerrorbladeBindings
} from '../lib/terrorblade-arcana.mjs';
import { nativeOverrides } from '../lib/native-overrides.mjs';
import { AssetStore, packVpk, Vpk } from '../lib/vpk.mjs';
import { normalizeSelections } from '../lib/namespace.mjs';
import { setPayload, combinedSetPayload } from '../public/set-studio.mjs';
const hero = {
  id: 'terrorblade',
  name: 'Terrorblade',
  model: 'models/heroes/terrorblade/terrorblade.vmdl_c',
  defaultSlotModels: {
    head: 'models/heroes/terrorblade/horns.vmdl_c',
    armor: 'models/heroes/terrorblade/armor.vmdl_c'
  },
  items: []
};
const row = { heroId: 'terrorblade', arcana: { mode: 'base', color: [163, 92, 255] } };
test('arcana validates the dedicated hero, RGB, mode and separate selection without relaxing generic arcana restrictions', () => {
  const b = { catalog: { heroes: [hero] } };
  const c = terrorbladeArcanaChoice(b, row);
  assert.equal(c.item.slot, 'arcana');
  assert.deepEqual(normalizeSelections(b, { mode: 'set', selections: [row] })[0].arcana, row.arcana);
  for (const bad of [
    { ...row, heroId: 'axe' },
    { ...row, arcana: { mode: 'other', color: [1, 2, 3] } },
    { ...row, arcana: { mode: 'base', color: [256, 2, 3] } },
    { ...row, arcana: { mode: 'base', color: [1, 2] } },
    { ...row, effectIds: ['lava'] }
  ])
    assert.throws(() => terrorbladeArcanaChoice(b, bad));
});
test('Rictus Ripper retains the attached ordinary head and selects arcana armor', () => {
  const c = terrorbladeArcanaChoice({ catalog: { heroes: [hero] } }, row),
    items = ['head', 'armor'].map(slot => ({
      hero,
      item: { id: slot, slot, model: `models/items/terrorblade/dreadhunt_${slot}/dreadhunt_${slot}.vmdl_c` },
      effects: []
    }));
  const result = arcanaStyles(items, c);
  assert.match(result[0].item.model, /dreadhunt_head\.vmdl_c$/);
  assert.match(result[1].item.model, /armor_arcana_style/);
  assert.equal(result[0].item.id, 'head');
  assert.deepEqual(result[0].item.nativeOverrides.particles, [
    'particles/econ/items/terrorblade/dreadhunt/dreadhunt_arcana_head_ambient.vpcf_c'
  ]);
  assert.match(items[0].item.model, /dreadhunt_head.vmdl_c$/);
  const owned = arcanaStyles(items, { arcana: { ...row.arcana, mode: 'owned' } });
  assert.equal(owned[0].item.replacesModel, 'models/heroes/terrorblade/horns_arcana.vmdl_c');
});
test('set payload retains arcana-only configurations and several heroes independently', () => {
  const state = { selected: new Map(), effects: new Map(), arcana: row.arcana };
  assert.deepEqual(setPayload(hero, state.selected, { arcana: state.arcana }).selections, [
    { heroId: 'terrorblade', slot: 'arcana', arcana: row.arcana }
  ]);
  assert.equal(combinedSetPayload([hero, { id: 'axe' }], new Map([['terrorblade', state]])).selections.length, 1);
});
test('arcana overlay preserves the selected head and protects duplicated namespaced equipment materials', () => {
  const original = new Map([
    ['models/heroes/terrorblade/horns.vmdl_c', Buffer.from('selected')],
    ['harlord/materials/test.vmat_c', Buffer.from('old')]
  ]);
  mergeArcanaFiles(
    original,
    {
      files: new Map([
        ['models/heroes/terrorblade/horns.vmdl_c', Buffer.from('arcana')],
        ['materials/test.vmat_c', Buffer.from('new')]
      ])
    },
    [{ hero, item: { slot: 'head' } }]
  );
  assert.equal(original.get('models/heroes/terrorblade/horns.vmdl_c').toString(), 'selected');
  assert.equal(original.get('harlord/materials/test.vmat_c').toString(), 'old');
});
test('arcana RGB cache persists across requests, isolates owned mode and coalesces simultaneous generation', async () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'des-tb-'));
  try {
    fs.mkdirSync(path.join(root, 'data', 'arcana-templates'), { recursive: true });
    assert.equal(hasTerrorbladeArcana(root), false);
    const data = Buffer.alloc(16);
    data.writeUInt32LE(16);
    data.writeUInt32LE(8, 8);
    const meta = 'materials/models/items/terrorblade/marauders_demon/marauders_demon.vmat_c';
    const resources = new Map([
      [meta, data],
      ['materials/test.vmat_c', data],
      ['models/heroes/terrorblade/terrorblade.vmdl_c', data]
    ]);
    for (const mode of ['base', 'owned'])
      fs.writeFileSync(
        path.join(root, 'data', 'arcana-templates', 'terrorblade-arcana-' + mode + '.vpk'),
        packVpk(resources)
      );
    assert.equal(hasTerrorbladeArcana(root), true);
    fs.writeFileSync(path.join(root, 'patcher'), 'native');
    let calls = 0;
    const builder = {
      root,
      config: { patcher: 'patcher' },
      store: new AssetStore(),
      run: async (_exe, args) => {
        if (args[0] === '--capabilities')
          return '{"terrorbladeArcana":true,"terrorbladeArcanaV2":true,"terrorbladeArcanaV3":true,"terrorbladeArcanaV4":true}';
        calls++;
        await new Promise(r => setTimeout(r, 5));
        const request = JSON.parse(fs.readFileSync(args[1]));
        assert.deepEqual(
          request.files.map(f => f.name),
          [meta]
        );
        for (const f of request.files) fs.copyFileSync(f.input, f.output);
      }
    };
    const c = terrorbladeArcanaChoice({ catalog: { heroes: [hero] } }, row),
      [a, b] = await Promise.all([prepareTerrorbladeArcana(builder, c), prepareTerrorbladeArcana(builder, c)]);
    assert.equal(a.file, b.file);
    assert.equal(calls, 1);
    await prepareTerrorbladeArcana(builder, c);
    assert.equal(calls, 1);
    assert.ok(new Vpk(a.file).read('materials/test.vmat_c'));
    const changed = { ...c, arcana: { ...c.arcana, color: [1, 2, 3] } };
    assert.notEqual((await prepareTerrorbladeArcana(builder, changed)).file, a.file);
    assert.equal(calls, 2);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test('arcana rejects legacy tints on ordinary gear and recolors Rictus and the selected demon', async () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'des-tb-palette-'));
  try {
    const folder = 'materials/models/items/terrorblade/';
    const ordinary = folder + 'older_head/head.vmat_c',
      ordinaryTexture = folder + 'older_head/head_color.vtex_c';
    const rictus = folder + 'dreadhunt_armor/armor.vmat_c',
      demon = folder + 'new_demon/demon.vmat_c';
    const model = 'models/items/terrorblade/new_demon/demon.vmdl_c';
    const bytes = tag => {
      const b = Buffer.alloc(20);
      b.writeUInt32LE(20);
      b.writeUInt32LE(tag, 16);
      return b;
    };
    const stock = bytes(1),
      template = bytes(2),
      colored = bytes(3);
    const templates = path.join(root, 'data', 'arcana-templates');
    fs.mkdirSync(templates, { recursive: true });
    const templateFiles = new Map([
      [ordinary, template],
      [ordinaryTexture, template],
      [rictus, template]
    ]);
    fs.writeFileSync(path.join(templates, 'terrorblade-arcana-base.vpk'), packVpk(templateFiles));
    fs.writeFileSync(path.join(root, 'patcher'), 'native');

    const builder = {
      root,
      config: { patcher: 'patcher' },
      store: {
        archives: [],
        read: () => stock,
        closure: ([source]) => ({
          files:
            source === model
              ? new Map([[demon, stock]])
              : new Map([
                  [ordinary, stock],
                  [ordinaryTexture, stock]
                ])
        })
      },
      run: async (_, args) => {
        if (args[0] === '--capabilities') return '{"terrorbladeArcanaV4":true}';
        const req = JSON.parse(fs.readFileSync(args[1]));
        assert.deepEqual(req.files.map(row => row.name).sort(), [rictus, demon].sort());
        for (const row of req.files) fs.writeFileSync(row.output, colored);
      }
    };
    const selections = [
      { hero, item: { slot: 'head', model: 'models/items/terrorblade/older_head/head.vmdl_c' } },
      { hero, item: { slot: 'demon', model } }
    ];
    const result = await prepareTerrorbladeArcana(builder, { hero, arcana: row.arcana }, selections);
    assert.deepEqual(result.files.get(ordinary), stock);
    assert.deepEqual(result.files.get(ordinaryTexture), stock);
    assert.deepEqual(result.tintMaterials, new Set([rictus, demon]));
    const packed = new Map([
      [ordinary, bytes(4)],
      [rictus, stock],
      [demon, stock]
    ]);
    mergeArcanaFiles(packed, result, selections);
    assert.deepEqual(packed.get(ordinary), bytes(4));
    assert.deepEqual(packed.get(rictus), colored);
    assert.deepEqual(packed.get(demon), colored);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test('arcana tints the blades, keeps the textures of its body and horns, and darkens them only for black', async () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'des-tb-blades-'));
  try {
    const folder = 'materials/models/heroes/terrorblade/',
      blades = folder + 'weapon_color.vmat_c',
      edited = folder + 'weapon_grad.vmat_c',
      bladeTexture = folder + 'weapon_color_psd_1.vtex_c',
      horns = folder + 'head_arcana_color.vmat_c',
      hornTexture = folder + 'head_arcana_color_psd_1.vtex_c';
    const bytes = (...tail) => {
      const b = Buffer.alloc(24);
      b.writeUInt32LE(24);
      Buffer.from(tail).copy(b, 16);
      return b;
    };
    const plain = bytes(1),
      gem = bytes(0xe6, 0x16, 0x46, 0x51);
    const templates = path.join(root, 'data', 'arcana-templates');
    fs.mkdirSync(templates, { recursive: true });
    fs.writeFileSync(
      path.join(templates, 'terrorblade-arcana-base.vpk'),
      packVpk(
        new Map([
          [horns, plain],
          [hornTexture, plain]
        ])
      )
    );
    fs.writeFileSync(path.join(root, 'patcher'), 'native');
    let asked;
    const builder = {
      root,
      config: { patcher: 'patcher' },
      store: {
        archives: [],
        read: name => (name === blades ? gem : plain),
        closure: ([source]) => ({
          files: source.endsWith('/weapon.vmdl_c')
            ? new Map([
                [blades, gem],
                [edited, plain],
                [bladeTexture, gem]
              ])
            : new Map()
        })
      },
      run: async (_, args) => {
        if (args[0] === '--capabilities') return '{"terrorbladeArcanaV4":true}';
        const req = JSON.parse(fs.readFileSync(args[1]));
        asked = req.files.map(f => f.name).sort();
        for (const f of req.files) fs.writeFileSync(f.output, plain);
      }
    };
    const run = color => prepareTerrorbladeArcana(builder, { hero, arcana: { ...row.arcana, color } }, []);
    const purple = await run([163, 92, 255]);
    assert.deepEqual(asked, [horns, blades].sort());
    assert.ok(purple.tintMaterials.has(blades));
    await run([0, 0, 0]);
    assert.deepEqual(asked, [horns, hornTexture, blades].sort());
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});
test('arcana does not overwrite selected cosmetic native icons and particle replacements', () => {
  const particle = 'particles/units/heroes/hero_terrorblade/terrorblade_ambient_eyes.vpcf_c',
    icon = 'panorama/images/spellicons/terrorblade_reflection_png.vtex_c';
  const packed = new Map([
    [particle, Buffer.from('selected-null')],
    [icon, Buffer.from('rictus-icon')]
  ]);
  const entries = [
    { target: particle, source: 'particles/error/null.vpcf_c' },
    { target: icon, source: 'rictus-icon.vtex_c' }
  ];
  mergeArcanaFiles(
    packed,
    {
      files: new Map([
        [particle, Buffer.from('arcana-eyes')],
        [icon, Buffer.from('arcana-icon')]
      ])
    },
    [{ hero, item: { slot: 'head', nativeOverrides: { entries } } }]
  );
  assert.equal(packed.get(particle).toString(), 'selected-null');
  assert.equal(packed.get(icon).toString(), 'rictus-icon');
});

test('demon preview has one hero mesh group and retains several selected effects', async () => {
  const { PreviewService } = await import('../lib/preview.mjs');
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'des-tb-demon-'));
  try {
    const header = Buffer.alloc(20);
    header.writeUInt32LE(0x46546c67);
    header.writeUInt32LE(2, 4);
    header.writeUInt32LE(20, 8);
    header.writeUInt32LE(0, 12);
    header.writeUInt32LE(0x4e4f534a, 16);
    const calls = [],
      service = Object.create(PreviewService.prototype);
    service.export = async (row, job) => {
      calls.push(row);
      job.directory = path.join(root, job.id.replaceAll('/', '_'));
      fs.mkdirSync(job.directory, { recursive: true });
      fs.writeFileSync(path.join(job.directory, 'hero.glb'), header);
      fs.writeFileSync(
        path.join(job.directory, 'effect.json'),
        JSON.stringify({ effects: [{ effectId: row.effect.id, scope: 'item', packet: { root: 'test' } }] })
      );
      job.status = 'ready';
    };
    const item = {
        id: 'demon',
        name: 'Rictus Demon',
        slot: 'demon',
        model: 'models/items/terrorblade/dreadhunt_demon/dreadhunt_demon.vmdl_c'
      },
      effects = [
        { id: 'frost', particle: 'frost.vpcf' },
        { id: 'lava', particle: 'lava.vpcf' }
      ],
      selection = { hero, item, effect: effects[0], effects, cosmeticsOnly: false },
      job = { id: 'demon-preview', owner: 'test' };
    await service.exportDemon({ hero, selections: [selection], partsOnly: true }, job, null);
    assert.equal(job.parts.length, 1);
    assert.equal(job.parts[0].role, 'hero');
    assert.equal(calls.length, 2);
    const packet = JSON.parse(fs.readFileSync(path.join(job.directory, 'effect.json')));
    assert.deepEqual(
      packet.effects.map(e => e.effectId),
      ['frost', 'lava']
    );
    assert.ok(packet.effects.every(e => e.scope === 'hero'));
    assert.equal(calls[0].hero.model, item.model);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test('selected head replaces both ordinary and owned arcana paths', () => {
  const selected = Buffer.from('chosen-rictus-head'),
    packed = new Map([['models/heroes/terrorblade/horns.vmdl_c', selected]]);
  mergeArcanaFiles(
    packed,
    { files: new Map([['models/heroes/terrorblade/horns.vmdl_c', Buffer.from('template-head')]]) },
    [{ hero, item: { slot: 'head', replacesModel: 'models/heroes/terrorblade/horns.vmdl_c' } }]
  );
  assert.deepEqual(packed.get('models/heroes/terrorblade/horns.vmdl_c'), selected);
  assert.deepEqual(packed.get('models/heroes/terrorblade/horns_arcana.vmdl_c'), selected);
});
test('native Sunder and demon attack targets use recolored native source trees rather than generic arcana particles', () => {
  const target = 'particles/units/heroes/hero_terrorblade/terrorblade_sunder.vpcf_c',
    source = 'particles/econ/items/terrorblade/terrorblade_back_ti8/terrorblade_sunder_ti8.vpcf_c',
    colored = Buffer.from('colored-immortal'),
    packed = new Map([
      [target, Buffer.from('native-original')],
      ['panorama/images/spellicons/terrorblade_sunder_png.vtex_c', Buffer.from('native-icon')]
    ]);
  mergeArcanaFiles(
    packed,
    {
      files: new Map([
        [target, Buffer.from('generic-arcana')],
        [source, colored]
      ])
    },
    [{ hero, item: { slot: 'back', nativeOverrides: { entries: [{ type: 'particle', source, target }] } } }]
  );
  assert.deepEqual(packed.get(target), colored);
  assert.equal(packed.get('panorama/images/spellicons/terrorblade_sunder_png.vtex_c').toString(), 'native-icon');
});

test('fixed Rictus head source and morph texture are used before model patching in both arcana modes', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'des-fixed-head-'));
  try {
    const selected = {
        hero,
        item: { slot: 'head', model: 'models/items/terrorblade/dreadhunt_head/dreadhunt_head.vmdl_c' }
      },
      builder = { root };
    assert.equal(terrorbladeHeadFiles(builder, []).size, 0);
    assert.throws(() => terrorbladeHeadFiles(builder, [selected]), /Install terrorblade-rictus-head/);
    const directory = path.join(root, 'data', 'arcana-templates');
    fs.mkdirSync(directory, { recursive: true });
    const head = Buffer.from('verified-attached-head'),
      texture = Buffer.from('morph');
    fs.writeFileSync(
      path.join(directory, 'terrorblade-rictus-head.vpk'),
      packVpk(
        new Map([
          ['models/heroes/terrorblade/horns.vmdl_c', head],
          ['models/heroes/terrorblade/horns/dreadhunt_head_lod0_vmorf.vtex_c', texture]
        ])
      )
    );
    for (const mode of ['base', 'owned']) {
      const choices = arcanaStyles([selected], { arcana: { mode } }),
        files = terrorbladeHeadFiles(builder, choices);
      assert.deepEqual(files.get(selected.item.model), head);
      assert.deepEqual(files.get('models/heroes/terrorblade/horns/dreadhunt_head_lod0_vmorf.vtex_c'), texture);
    }
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});
test('arcana custom weapons disable the entire base sword family without touching selected immortal particles', () => {
  const empty = Buffer.from('null'),
    native = 'particles/econ/items/terrorblade/immortal/ambient.vpcf_c',
    files = new Map([[native, Buffer.from('immortal')]]),
    store = { read: () => empty };
  suppressTerrorbladeBaseBlades(files, [{ hero, item: { slot: 'head' } }], store);
  assert.equal(files.size, 1);
  suppressTerrorbladeBaseBlades(files, [{ hero, item: { slot: 'weapon', isDefault: true } }], store);
  assert.equal(files.size, 1);
  files.set(
    'particles/units/heroes/hero_terrorblade/terrorblade_ambient_sword_workshop_left_a.vpcf_c',
    Buffer.from('old-default')
  );
  suppressTerrorbladeBaseBlades(
    files,
    [
      {
        hero,
        item: {
          slot: 'weapon',
          model: 'models/items/terrorblade/immortal.vmdl_c',
          nativeOverrides: { particles: [native] }
        }
      }
    ],
    store
  );
  assert.equal(files.size, 7);
  for (const [name, bytes] of files) assert.equal(bytes.toString(), name === native ? 'immortal' : 'null');
});

test('arcana preserves eye/core chain, uses the Rictus arcana eye, and keeps ordinary blade glow', () => {
  const source = {
    hero,
    item: {
      model: 'models/items/terrorblade/dreadhunt_head/dreadhunt_head.vmdl_c',
      slot: 'head',
      nativeOverrides: {
        entries: [
          {
            type: 'particle',
            target: 'particles/units/heroes/hero_terrorblade/terrorblade_ambient_eyes.vpcf_c',
            source: 'particles/error/null.vpcf_c'
          }
        ],
        particles: ['particles/econ/items/terrorblade/dreadhunt/dreadhunt_head_ambient.vpcf_c']
      }
    }
  };
  const [styled] = arcanaStyles([source], { arcana: { mode: 'base' } });
  assert.equal(styled.item.nativeOverrides.entries.length, 1);
  assert.equal(styled.item.nativeOverrides.entries[0].source, 'particles/error/null.vpcf_c');
  assert.deepEqual(styled.item.nativeOverrides.heroParticles, styled.item.nativeOverrides.particles);
  assert.equal(source.item.nativeOverrides.entries.length, 1);
  assert.match(styled.item.nativeOverrides.particles[0], /dreadhunt_arcana_head_ambient/);
  const name = 'particles/units/heroes/hero_terrorblade/terrorblade_ambient_sword_blade.vpcf_c',
    bytes = Buffer.from('needed-glow'),
    files = new Map([[name, bytes]]);
  suppressTerrorbladeBaseBlades(
    files,
    [
      {
        hero,
        item: {
          slot: 'weapon',
          model: 'models/items/terrorblade/marauder/weapon.vmdl_c',
          nativeOverrides: {
            particles: ['particles/units/heroes/hero_terrorblade/terrorblade_ambient_sword_workshop_right.vpcf_c'],
            entries: []
          }
        }
      }
    ],
    { read: () => Buffer.from('null') }
  );
  assert.deepEqual(files.get(name), bytes);
  assert.deepEqual(
    arcanaSourceColor('materials/models/items/terrorblade/dreadhunt_demon/dreadhunt_demon_color_tga_dcdc81e7.vtex_c'),
    [255, 60, 40]
  );
  assert.deepEqual(
    arcanaSourceColor('particles/econ/items/terrorblade/dreadhunt/dreadhunt_demon_ambient.vpcf_c'),
    [84, 183, 196]
  );
  assert.equal(arcanaSourceColor('materials/test.vtex_c', true), null);
});

test('Terror Wave discovery includes hero and economy fear/scepter trees and excludes unrelated heroes', () => {
  assert.equal(isTerrorWaveParticle('particles/units/heroes/hero_terrorblade/terrorblade_fear.vpcf_c'), true);
  assert.equal(isTerrorWaveParticle('particles/econ/items/terrorblade/set/terror_wave.vpcf_c'), true);
  assert.equal(isTerrorWaveParticle('particles/units/heroes/hero_other/scepter.vpcf_c'), false);
  assert.equal(isTerrorWaveParticle('particles/units/heroes/hero_terrorblade/attack.vpcf_c'), false);
});

test('TB icon choice validates, switches all six abilities plus Manta/Skadi, and leaves particles unchanged', () => {
  const builder = { catalog: { heroes: [hero] }, store: { read: n => Buffer.from('game:' + n) } },
    choice = terrorbladeArcanaChoice(builder, { ...row, arcana: { ...row.arcana, icons: 'set' } }),
    choices = [{ hero, item: { model: 'models/items/terrorblade/dreadhunt_weapon/dreadhunt_weapon.vmdl_c' } }];
  assert.equal(choice.arcana.icons, 'set');
  assert.throws(() => terrorbladeArcanaChoice(builder, { ...row, arcana: { ...row.arcana, icons: 'other' } }), /icon/);
  assert.equal(rictusIcons.length, 8);
  for (const name of ['manta', 'skadi']) {
    const entry = rictusIcons.find(e => e.target === 'panorama/images/items/' + name + '_png.vtex_c');
    assert.equal(
      entry.source,
      'panorama/images/items/econ/heroes/terrorblade/dreadhunt/dreadhunt_' + name + '_png.vtex_c'
    );
  }
  const overlay = {
      files: new Map(
        rictusIcons.flatMap(e => [
          [e.source, Buffer.from('set:' + e.source)],
          [e.target, Buffer.from('arcana:' + e.target)]
        ])
      )
    },
    packed = new Map([['particles/test.vpcf_c', Buffer.from('keep')]]);
  applyTerrorbladeIcons(builder, packed, overlay, choices, choice);
  for (const e of rictusIcons) assert.equal(packed.get(e.target).toString(), 'set:' + e.source);
  applyTerrorbladeIcons(builder, packed, overlay, choices, { arcana: { icons: 'arcana' } });
  for (const e of rictusIcons)
    assert.equal(packed.get(e.target).toString(), (e.target.includes('/items/') ? 'game:' : 'arcana:') + e.target);
  assert.equal(packed.get('particles/test.vpcf_c').toString(), 'keep');
  const native = nativeOverrides({
    modifier: { type: 'inventory_icon', asset: 'skadi', modifier: 'econ/heroes/terrorblade/dreadhunt/dreadhunt_skadi' }
  });
  assert.equal(native.entries[0].target, 'panorama/images/items/skadi_png.vtex_c');
  assert.equal(
    native.entries[0].source,
    'panorama/images/items/econ/heroes/terrorblade/dreadhunt/dreadhunt_skadi_png.vtex_c'
  );
});
test('selected workshop particles and snapshots take precedence over older arcana template versions', async () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'des-tb-priority-'));
  try {
    const particle = 'particles/units/heroes/hero_terrorblade/terrorblade_ambient_sword_workshop_right.vpcf_c',
      snapshot = 'particles/models/items/terrorblade/weapon.vsnap_c',
      bytes = tag => {
        const b = Buffer.alloc(20);
        b.writeUInt32LE(20);
        b.writeUInt32LE(tag, 16);
        return b;
      },
      old = bytes(1),
      current = bytes(2);
    fs.mkdirSync(path.join(root, 'data', 'arcana-templates'), { recursive: true });
    fs.writeFileSync(
      path.join(root, 'data', 'arcana-templates', 'terrorblade-arcana-base.vpk'),
      packVpk(
        new Map([
          [particle, old],
          [snapshot, old]
        ])
      )
    );
    const game = path.join(root, 'game.vpk');
    fs.writeFileSync(
      game,
      packVpk(
        new Map([
          [particle, current],
          [snapshot, current]
        ])
      )
    );
    fs.writeFileSync(path.join(root, 'patcher'), 'native');
    const builder = {
      root,
      config: { patcher: 'patcher' },
      store: new AssetStore([game]),
      run: async (exe, args) => {
        if (args[0] === '--capabilities') return '{"terrorbladeArcanaV4":true}';
        const request = JSON.parse(fs.readFileSync(args[1]));
        for (const f of request.files) {
          assert.deepEqual(fs.readFileSync(f.input), current);
          assert.deepEqual(f.sourceColor, [84, 183, 196]);
          fs.copyFileSync(f.input, f.output);
        }
      }
    };
    const result = await prepareTerrorbladeArcana(builder, { arcana: { mode: 'base', color: [1, 2, 3] } }, [
      {
        hero,
        item: {
          model: 'models/items/test.vmdl_c',
          nativeOverrides: {
            entries: [{ type: 'particle_snapshot', source: snapshot, target: snapshot }],
            particles: [particle]
          }
        }
      }
    ]);
    assert.deepEqual(result.files.get(particle), current);
    assert.deepEqual(result.files.get(snapshot), current);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});
test('an item glow under a scoped name is recolored with everything it draws', async () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'des-tb-scoped-'));
  try {
    const scoped = 'harlord/particles/wearables/0123456789abcdef01234567.vpcf_c',
      bytes = Buffer.alloc(20);
    bytes.writeUInt32LE(20);
    fs.mkdirSync(path.join(root, 'data', 'arcana-templates'), { recursive: true });
    fs.writeFileSync(
      path.join(root, 'data', 'arcana-templates', 'terrorblade-arcana-base.vpk'),
      packVpk(new Map([['particles/units/heroes/hero_terrorblade/other.vpcf_c', bytes]]))
    );
    const game = path.join(root, 'game.vpk');
    fs.writeFileSync(game, packVpk(new Map([['particles/unrelated.vpcf_c', bytes]])));
    fs.writeFileSync(path.join(root, 'patcher'), 'native');
    const black = Buffer.from('black'),
      builder = {
        root,
        config: { patcher: 'patcher' },
        store: new AssetStore([game]),
        run: async (exe, args) => {
          if (args[0] === '--capabilities') return '{"terrorbladeArcanaV4":true}';
          for (const f of JSON.parse(fs.readFileSync(args[1])).files) fs.writeFileSync(f.output, black);
        }
      },
      selections = [
        {
          hero,
          item: {
            slot: 'back',
            model: 'models/items/test.vmdl_c',
            nativeOverrides: { entries: [], particles: [scoped] }
          }
        }
      ],
      packed = new Map([[scoped, bytes]]);
    const result = await prepareTerrorbladeArcana(
      builder,
      { arcana: { mode: 'base', color: [0, 0, 0] } },
      selections,
      packed
    );
    mergeArcanaFiles(packed, result, selections);
    assert.deepEqual(packed.get(scoped), black);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});
test('TB bindings move eye, chest and TI8 wings to the hero while retaining exact donor attachment sources', async () => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'des-tb-bindings-'));
  try {
    const head = 'models/items/terrorblade/dreadhunt_head/dreadhunt_head.vmdl_c',
      wings = 'particles/econ/items/terrorblade/terrorblade_back_ti8/terrorblade_back_ambient_ti8.vpcf_c',
      eye = 'particles/econ/items/terrorblade/dreadhunt/dreadhunt_arcana_head_ambient.vpcf_c',
      body = 'particles/econ/items/terrorblade/terrorblade_horns_arcana/terrorblade_ambient_body_arcana_horns.vpcf_c',
      model = hero.model,
      back = 'models/heroes/terrorblade/wings.vmdl_c',
      horns = hero.defaultSlotModels.head;
    const selections = arcanaStyles(
        [
          { hero, item: { slot: 'head', model: head } },
          {
            hero: { ...hero, defaultSlotModels: { back } },
            item: {
              slot: 'back',
              model: 'models/items/terrorblade/back.vmdl_c',
              nativeOverrides: { entries: [], particles: [wings] }
            }
          }
        ],
        { arcana: { mode: 'base' } }
      ),
      packed = new Map(
        [
          model,
          back,
          horns,
          'models/heroes/terrorblade/horns_arcana.vmdl_c',
          'harlord/' + eye,
          'harlord/' + wings,
          body
        ].map(n => [n, Buffer.from(n)])
      );
    let manifest;
    const builder = {
      root: directory,
      config: { patcher: 'patcher' },
      store: { read: n => (n === head ? Buffer.from('original-head-attachment') : null) },
      run: async (exe, args) => {
        if (args[0] === '--capabilities') return '{"terrorbladeBindingsV1":true}';
        manifest = JSON.parse(fs.readFileSync(args[1]));
        for (const r of manifest.files) fs.copyFileSync(r.input, r.output);
      }
    };
    await finalizeTerrorbladeBindings(builder, packed, selections, { arcana: { mode: 'base' } }, directory);
    const binding = manifest.files.find(r => r.particles);
    assert.equal(binding.particles.length, 3);
    assert.ok(binding.particles.includes(body.replace(/_c$/, '')));
    assert.deepEqual(
      binding.attachments.flatMap(a => a.names),
      ['attach_eye', 'attach_wing_l', 'attach_wing_r']
    );
    assert.equal(manifest.files.filter(r => r.selfBindings).length, 2);
    assert.deepEqual(fs.readdirSync(directory), []);
  } finally {
    fs.rmSync(directory, { recursive: true, force: true });
  }
});

test('explicit default head never replaces the arcana head or its authored body animation bytes', () => {
  const body = hero.model,
    head = hero.defaultSlotModels.head,
    arcanaHead = 'models/heroes/terrorblade/horns_arcana.vmdl_c';
  const packed = new Map([
    [body, Buffer.from('stock-body')],
    [head, Buffer.from('stock-head')],
    [arcanaHead, Buffer.from('stock-alias')]
  ]);
  const arcanaBody = Buffer.from('authored-arcana-body-and-animation'),
    arcanaHorns = Buffer.from('authored-arcana-head');
  mergeArcanaFiles(
    packed,
    {
      files: new Map([
        [body, arcanaBody],
        [head, arcanaHorns]
      ])
    },
    [
      {
        hero,
        item: {
          slot: 'head',
          isDefault: true,
          replacesModel: head,
          nativeOverrides: { entries: [{ type: 'model', target: body }] }
        }
      }
    ]
  );
  assert.deepEqual(packed.get(body), arcanaBody);
  assert.deepEqual(packed.get(head), arcanaHorns);
  assert.deepEqual(packed.get(arcanaHead), arcanaHorns);
});

test('arcana overlay keeps the selected Metamorphosis model at the transformation path', () => {
  const target = 'models/heroes/terrorblade/demon.vmdl_c',
    selected = Buffer.from('selected demon'),
    template = Buffer.from('template demon');
  const packed = new Map([
    [target, selected],
    [hero.model, Buffer.from('ordinary body')]
  ]);
  mergeArcanaFiles(packed, { files: new Map([[target, template]]) }, [{ hero, item: { slot: 'demon' } }]);
  assert.equal(packed.get(target), selected);
  assert.equal(packed.get(hero.model).toString(), 'ordinary body');
  mergeArcanaFiles(packed, { files: new Map([[target, template]]) }, []);
  assert.equal(packed.get(target), template);
});
test('the base mode asks for the arcana attacks by the modifier items_game gives them, after the rules of worn items', async () => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'des-tb-activities-')),
    model = 'models/heroes/terrorblade/terrorblade.vmdl_c',
    packed = new Map([[model, Buffer.from('arcana body')]]);
  let request;
  const builder = {
      root: directory,
      run: async (exe, args) => {
        assert.equal(args[0], '--activity-rules');
        request = JSON.parse(fs.readFileSync(args[1]));
        fs.writeFileSync(request.output, 'attacks usable');
      }
    },
    plan = { rules: [{ asset: 'ACT_DOTA_ATTACK', modifier: 'item' }], knownModifiers: ['item'] };
  try {
    await applyTerrorbladeActivities(builder, packed, { arcana: { mode: 'owned' } }, plan, directory, 'patcher');
    assert.equal(packed.get(model).toString(), 'arcana body');
    await applyTerrorbladeActivities(builder, packed, { arcana: { mode: 'base' } }, plan, directory, 'patcher');
    assert.equal(packed.get(model).toString(), 'attacks usable');
    assert.deepEqual(request.rules[0], { asset: 'ALL', modifier: 'abysm' });
    assert.equal(request.rules[1].priority, 1);
    assert.deepEqual(request.knownModifiers, ['abysm', 'item']);
    assert.deepEqual(fs.readdirSync(directory), []);
  } finally {
    fs.rmSync(directory, { recursive: true, force: true });
  }
});
