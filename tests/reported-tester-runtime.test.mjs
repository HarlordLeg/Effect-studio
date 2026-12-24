import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {
  THREE,
  mergeWearableClips,
  heroMaterial,
  Simulation,
  holdRootMotion,
  rootBones
} from './helpers/viewer-test-runtime.bundle.mjs';
import { nativeOverrides, resolveNativeSnapshots } from '../lib/native-overrides.mjs';
import { wearablePointPositions, prepareWearableParticles } from '../lib/wearable-particles.mjs';
import { expandedArcanaChoices } from '../lib/expanded-arcanas.mjs';
import { independentWearableRuntime } from '../lib/tester/runtime-wearables.mjs';
import { previewControlPoints } from '../lib/particle-control-points.mjs';
import { resolveIndexedSoundEvents } from '../lib/sound-overrides.mjs';
import { diagnosticClosure } from '../tools/collect-tester-diagnostics.mjs';
const economy = JSON.parse(fs.readFileSync(new URL('./fixtures/new-arcana-economy.json', import.meta.url)));
for (const [style, value] of [
  [0, null],
  [1, 40],
  [2, 100]
])
  test(`PA style ${style + 1} keeps authored CP26`, () => {
    const hero = {
        id: 'phantom_assassin',
        model: 'models/heroes/phantom_assassin/phantom_assassin.vmdl_c',
        defaultSlotModels: { weapon: 'models/heroes/phantom_assassin/phantom_assassin_weapon.vmdl_c' },
        items: []
      },
      builder = { catalog: { heroes: [hero] }, expandedArcanaEconomy: { items: economy }, store: { has: () => true } },
      rows = expandedArcanaChoices(builder, hero.id, { style }),
      points = rows
        .flatMap(r => r.item.nativeOverrides.controlPointPositions ?? [])
        .filter(p => p.particle.includes('elder_smith'));
    assert.equal(new Set(points.map(p => p.particle)).size, value === null ? 0 : 2);
    for (const p of points) {
      assert.equal(p.point, 26);
      assert.deepEqual(p.position, [value, 0, 0]);
    }
  });
test('CP26 applies without an economy attachment record and rejects invalid values', async () => {
  assert.throws(
    () =>
      nativeOverrides({
        x: {
          type: 'particle_control_point',
          asset: 'particles/a.vpcf',
          control_point_number: 26,
          cp_position: 'bad 0 0'
        }
      }),
    /Invalid/
  );
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'cp26-')),
    source = 'particles/a.vpcf_c',
    choice = {
      hero: { id: 'phantom_assassin' },
      item: {
        id: 'body',
        model: 'body.vmdl_c',
        nativeOverrides: {
          particles: [source],
          entries: [],
          controlPointPositions: [{ particle: source, point: 26, position: [100, 0, 0] }]
        }
      }
    },
    builder = {
      root,
      store: { read: p => (p === 'scripts/items/items_game.txt' ? null : Buffer.from('source')) },
      run: async (_, args) => {
        if (args[0] === '--capabilities')
          return JSON.stringify({ wearableBindingsV1: true, wearableControlPointPositionsV1: true });
        const q = JSON.parse(fs.readFileSync(args[1]));
        assert.deepEqual(q.particles[0].positions, choice.item.nativeOverrides.controlPointPositions);
        fs.writeFileSync(q.particles[0].output, 'cp26');
        return '';
      }
    };
  try {
    const out = await prepareWearableParticles(builder, [choice], root, 'native');
    assert.equal([...out.files.values()][0].toString(), 'cp26');
  } finally {
    fs.rmSync(root, { force: true, recursive: true });
  }
});
test('preview CP input precedes remaps without modifying children or cached packet', () => {
  const p = {
      root: 'a.vpcf_c',
      definitions: {
        'a.vpcf_c': { m_PreEmissionOperators: [{ _class: 'C_OP_RemapCPtoCP', m_nInputControlPoint: 26 }] },
        'child.vpcf_c': { sentinel: true }
      }
    },
    pos = [{ point: 26, position: [100, 0, 0] }],
    out = previewControlPoints(p, pos);
  assert.deepEqual(out.definitions['a.vpcf_c'].m_PreEmissionOperators[0].m_vecCP1Pos, [100, 0, 0]);
  assert.equal(p.definitions['a.vpcf_c'].m_PreEmissionOperators.length, 1);
  assert.deepEqual(out.definitions['child.vpcf_c'], p.definitions['child.vpcf_c']);
  assert.deepEqual(previewControlPoints(out, pos), out);
});
test('only exact animated saw and Jade Reckoning models keep independent runtime', () => {
  assert.equal(
    independentWearableRuntime(
      { id: 'shredder' },
      { model: 'models/items/shredder/timbersaw_ti9_immortal_offhand/timbersaw_ti9_immortal_offhand.vmdl_c' }
    ),
    'timber-saw-animations'
  );
  assert.equal(
    independentWearableRuntime(
      { id: 'earth_spirit' },
      { model: 'models/items/earth_spirit/jade_reckoning_v2/mesh/jade_reckoning_v2.vmdl_c' }
    ),
    'jade-reckoning-runtime'
  );
  assert.equal(independentWearableRuntime({ id: 'earth_spirit' }, { model: 'other.vmdl_c' }), null);
});
test('item activity adds only extra bone tracks to existing hero animation', () => {
  const scene = new THREE.Scene(),
    root = new THREE.Bone(),
    saw = new THREE.Bone();
  root.name = 'root';
  saw.name = 'blade_01_JNT';
  scene.add(root);
  root.add(saw);
  const base = new THREE.VectorKeyframeTrack(root.uuid + '.position', [0, 1], [0, 0, 0, 1, 0, 0]),
    hero = new THREE.AnimationClip('loadout', 1, [base]),
    item = new THREE.AnimationClip('timb_ti9_loadout', 1, [
      new THREE.VectorKeyframeTrack('root.position', [0, 1], [9, 9, 9, 9, 9, 9]),
      new THREE.VectorKeyframeTrack('blade_01_JNT.position', [0, 1], [0, 0, 0, 0, 1, 0])
    ]),
    clips = new Map([['loadout', hero]]);
  const merge = () =>
    mergeWearableClips(
      clips,
      { scene, animations: [item] },
      [{ name: item.name, activity: 'ACT_DOTA_LOADOUT' }],
      [{ name: 'loadout', activity: 'ACT_DOTA_LOADOUT' }],
      new Set(['root']),
      b => b.name.toLowerCase(),
      b => b
    );
  merge();
  assert.equal(hero.tracks.length, 2);
  assert.equal(hero.tracks[0], base);
  assert.equal(hero.tracks[1].name, saw.uuid + '.position');
  merge();
  assert.equal(hero.tracks.length, 2);
});
test("an item's plain clip plays under the hero variant the item picks, unless it has its own for it", () => {
  const scene = new THREE.Scene(),
    saw = new THREE.Bone();
  saw.name = 'blade';
  scene.add(saw);
  const clip = (name, x) =>
      new THREE.AnimationClip(name, 1, [new THREE.VectorKeyframeTrack('blade.position', [0, 1], [x, 0, 0, x, 0, 0])]),
    empty = name => new THREE.AnimationClip(name, 1, []),
    run = (animations, own) => {
      const clips = new Map(['loadout', 'ti9_loadout'].map(name => [name, empty(name)]));
      mergeWearableClips(
        clips,
        { scene, animations },
        own,
        [
          { name: 'loadout', activity: 'ACT_DOTA_LOADOUT' },
          { name: 'ti9_loadout', activity: 'ACT_DOTA_LOADOUT', modifiers: ['ti9'] }
        ],
        new Set(),
        b => b.name,
        b => b
      );
      return ['loadout', 'ti9_loadout'].map(name => clips.get(name).tracks[0]?.values[0]);
    },
    plain = { name: 'saw_loadout', activity: 'ACT_DOTA_LOADOUT' };
  assert.deepEqual(run([clip('saw_loadout', 1)], [plain]), [1, 1]);
  assert.deepEqual(
    run([clip('saw_loadout', 1)], [plain, { name: 'x', activity: 'ACT_DOTA_LOADOUT', modifiers: ['ti9'] }]),
    [1, undefined]
  );
});
test('an item without an attack clip keeps its idle there, within the attack', () => {
  const scene = new THREE.Scene(),
    saw = new THREE.Bone();
  saw.name = 'blade';
  scene.add(saw);
  const attack = new THREE.AnimationClip('attack', 1, []),
    clips = new Map([['attack', attack]]),
    idle = new THREE.AnimationClip('saw_idle', 7, [
      new THREE.VectorKeyframeTrack('blade.position', [0, 0.5, 7], [1, 0, 0, 2, 0, 0, 3, 0, 0])
    ]);
  mergeWearableClips(
    clips,
    { scene, animations: [idle] },
    [{ name: 'saw_idle', activity: 'ACT_DOTA_IDLE' }],
    [{ name: 'attack', activity: 'ACT_DOTA_ATTACK' }],
    new Set(),
    b => b.name,
    b => b
  );
  assert.equal(attack.duration, 1);
  assert.deepEqual([...attack.tracks[0].times], [0, 0.5]);
});
test('clips an item tags with its own modifier alone are its plain ones', () => {
  const scene = new THREE.Scene(),
    ball = new THREE.Bone();
  ball.name = 'sphere';
  scene.add(ball);
  const clip = (name, x) =>
      new THREE.AnimationClip(name, 1, [new THREE.VectorKeyframeTrack('sphere.position', [0, 1], [x, 0, 0, x, 0, 0])]),
    clips = new Map(['idle_anim', 'run_anim', 'loadout_anim'].map(n => [n, new THREE.AnimationClip(n, 1, [])]));
  mergeWearableClips(
    clips,
    { scene, animations: [clip('idle', 1), clip('run', 2)] },
    [
      { name: 'idle', activity: 'ACT_DOTA_IDLE', modifiers: ['mace'] },
      { name: 'run', activity: 'ACT_DOTA_RUN', modifiers: ['mace'] }
    ],
    [
      { name: 'idle_anim', activity: 'ACT_DOTA_IDLE' },
      { name: 'run_anim', activity: 'ACT_DOTA_RUN' },
      { name: 'loadout_anim', activity: 'ACT_DOTA_LOADOUT' }
    ],
    new Set(),
    b => b.name,
    b => b
  );
  assert.deepEqual(
    [...clips.values()].slice(0, 3).map(c => c.tracks[0]?.values[0]),
    [1, 2, 1]
  );
});
test('only the bone that carries the body is held in place, not a weapon hung on the root', () => {
  const bone = (name, parent, x = 0) => {
      const b = new THREE.Bone();
      b.name = name;
      b.position.x = x;
      parent.add(b);
      return b;
    },
    scene = new THREE.Scene(),
    root = bone('root', scene),
    pelvis = bone('pelvis', root),
    bow = bone('bow', root);
  bone('head', bone('spine', pelvis));
  const track = (b, x) => new THREE.VectorKeyframeTrack(b.uuid + '.position', [0, 1], [x, 0, 0, x, 0, 0]),
    clip = new THREE.AnimationClip('idle', 1, [track(pelvis, 7), track(bow, 5)]);
  assert.equal(holdRootMotion(clip, rootBones(scene)), true);
  assert.equal(clip.tracks[0].values[0], 0);
  assert.equal(clip.tracks[1].values[0], 5);
});
test('explicit opacity image becomes an alpha mask; solid materials stay solid', () => {
  const t = new THREE.Texture(),
    m = heroMaterial({ opacity: 'wing-mask' }, () => t, { value: 0 }, {}),
    solid = heroMaterial({}, () => t, { value: 0 }, {});
  assert.equal(heroMaterial({ oneSided: true }, () => t, { value: 0 }, {}).side, 0);
  assert.equal(solid.side, 2);
  assert.equal(m.alphaMap, t);
  assert.equal(m.transparent, true);
  assert.equal(solid.transparent, false);
  m.dispose();
  solid.dispose();
  t.dispose();
});
test('only retired Pinfold End falls back to the base sound and reports it', () => {
  const banks = [{ name: 'soundevents/a.vsndevts_c', events: ['Hero_Disruptor.KineticField.End'] }],
    request = {
      hero: 'disruptor',
      target: 'Hero_Disruptor.KineticField.End',
      source: 'Hero_Disruptor.KineticField.Pinfold.End',
      type: 'sound'
    },
    out = resolveIndexedSoundEvents([request], banks);
  assert.deepEqual(out.events, []);
  assert.match(out.warnings[0], /оставлен базовый звук/);
  assert.throws(
    () => resolveIndexedSoundEvents([{ ...request, source: 'Some.Other.Missing.Event' }], banks),
    /Не найдено/
  );
});
test('only absent legacy Clock gold icon falls back; particle dependencies remain required', () => {
  const source = 'panorama/images/spellicons/clockwerk/cw_ti10_immortal_ability_icon/cw_hookshot_gold_png.vtex_c',
    item = {
      nativeOverrides: {
        entries: [
          { type: 'ability_icon', source, target: 'target.vtex_c' },
          { type: 'particle', source: 'particles/required.vpcf_c', target: 'particles/target.vpcf_c' }
        ],
        particles: [],
        unsupported: []
      }
    },
    store = { has: p => p !== source, read: p => (p === source ? null : Buffer.alloc(16)) };
  const out = resolveNativeSnapshots(store, item);
  assert.equal(out.entries.length, 1);
  assert.equal(out.entries[0].type, 'particle');
  assert.match(out.warnings[0], /оставлена базовая/);
});
test('diagnostics reports missing original roots instead of silently claiming repaired assets', () => {
  const bytes = Buffer.alloc(16),
    store = { read: p => (p === 'models/exists.vmdl_c' ? bytes : null) },
    out = diagnosticClosure(store, ['models/exists.vmdl_c', 'models/missing.vmdl_c']);
  assert.equal(out.files.size, 1);
  assert.deepEqual(out.missing, [{ name: 'models/missing.vmdl_c', referencedBy: [] }]);
});

test('missing position snapshot cannot pile Void bracer glows at model origin', async () => {
  const lib = { unsupported: new Set(), renderer: () => null, snapshot: () => null, system: () => null };
  const def = {
    m_flConstantRadius: 80,
    m_hSnapshot: 'missing.vsnap',
    m_nSnapshotControlPoint: 6,
    m_Initializers: [{ _class: 'C_INIT_InitSkinnedPositionFromCPSnapshot', m_nSnapshotControlPointNumber: 6 }]
  };
  const sim = new Simulation(def, lib);
  sim.emit(0);
  assert.equal(sim.particles.length, 0);
  assert.ok([...lib.unsupported][0].includes('snapshot unavailable'));
  const positioned = new Simulation(
    { ...def, m_hSnapshot: 'valid.vsnap' },
    { ...lib, snapshot: () => ({ count: 1, point: () => new THREE.Vector3(5, 6, 7) }) }
  );
  positioned.emit(0);
  assert.equal(positioned.particles.length, 1);
  assert.deepEqual(positioned.particles[0].pos.toArray(), [5, 6, 7]);
});

test('reported Axe, DK sword and Dark Seer book retain their owning runtime only for exact models', () => {
  for (const [hero, model] of [
    ['dawnbreaker', 'dawnbreaker/dawnbreaker_lady_of_blaze_weapon/dawnbreaker_lady_of_blaze_weapon'],
    ['dawnbreaker', 'dawnbreaker/judgement_of_light_armor/judgement_of_light_armor'],
    ['axe', 'axe/demon_blood/demon_blood_weapon'],
    ['dragon_knight', 'dragon_knight/aurora_warrior_set_weapon/aurora_warrior_set_weapon'],
    ['dark_seer', 'dark_seer/imperious_tactician_back/imperious_tactician_back']
  ]) {
    assert.ok(independentWearableRuntime({ id: hero }, { model: 'models/items/' + model + '.vmdl_c' }));
    assert.equal(independentWearableRuntime({ id: hero }, { model: 'models/items/' + model + '_other.vmdl_c' }), null);
  }
});

test('Invoker persona Dark Artistry cape keeps its native owner without matching ordinary capes', () => {
  const hero = { id: 'invoker_persona1', baseHeroId: 'invoker', isPersona: true };
  assert.equal(
    independentWearableRuntime(hero, {
      model: 'models/items/invoker_kid/dark_artistry_kid/invoker_kid_dark_artistry_back.vmdl_c'
    }),
    'invoker-persona-cape-runtime'
  );
  assert.equal(
    independentWearableRuntime(hero, { model: 'models/items/invoker/dark_artistry/dark_artistry_cape_model.vmdl_c' }),
    null
  );
});
test('an arcana variant keeps its own bird colour, always as a world value', () => {
  const dir = 'particles/econ/items/windrunner/wr_ti8_immortal_shoulder/',
    plain = dir + 'wr_ti8_ambients.vpcf_c',
    alt = dir + 'wr_ti8_ambients_arcana_alt.vpcf_c',
    crimson = dir + 'wr_ti8_crimson_ambients_arcana_alt.vpcf_c',
    native = {
      controlPointPositions: [{ particle: plain, point: 16, position: [255, 220, 35] }],
      particleReplacements: { [plain]: alt }
    };
  assert.deepEqual(wearablePointPositions(native, plain), native.controlPointPositions);
  const inherited = wearablePointPositions(native, alt);
  assert.equal(inherited[0].keepAuthored, true);
  // Another effect of the item may carry a point and have no replacement (Pudge's arcana).
  assert.deepEqual(wearablePointPositions({ controlPointPositions: native.controlPointPositions }, alt), []);
  // Valve left the world flag out of the crimson one: its colour followed the hero's position.
  assert.deepEqual(wearablePointPositions({}, crimson), [
    { particle: crimson, point: 16, position: [255, 70, 50], keepAuthored: true }
  ]);
  const packet = {
      root: alt,
      definitions: {
        [alt]: {
          m_PreEmissionOperators: [
            { _class: 'C_OP_SetSingleControlPointPosition', m_nCP1: 16, m_vecCP1Pos: [0, 191, 255] }
          ]
        }
      }
    },
    out = previewControlPoints(packet, inherited).definitions[alt].m_PreEmissionOperators;
  assert.equal(out.length, 1);
  assert.deepEqual(out[0].m_vecCP1Pos, [0, 191, 255]);
  assert.equal(out[0].m_bUseWorldLocation, true);
});
