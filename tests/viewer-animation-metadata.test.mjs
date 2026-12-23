import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { sceneAnimations, sourceModel } from '../public/viewer/scene-animations.mjs';
import { SceneSource, writeGlb } from '../public/viewer/scene-source.mjs';
import { createModelMetadata } from '../public/viewer/model-metadata.mjs';
import { ViewerMetadata } from '../lib/viewer-metadata.mjs';
test('native loadout activity wins over a flying idle; loop and additive flags come from sequence metadata', () => {
  const result = sceneAnimations(
    [{ name: 'idle_float' }, { name: 'stand' }, { name: 'attack' }, { name: '@internal' }, { name: 'bindPose' }],
    [
      { name: 'stand', activity: 'ACT_DOTA_LOADOUT', loop: true },
      { name: 'attack', activity: 'ACT_DOTA_ATTACK', loop: false, additive: true }
    ]
  );
  assert.equal(result.idle, 'stand');
  assert.equal(result.list[0].name, 'stand');
  assert.equal(result.list.find(c => c.name === 'attack').additive, true);
  assert.equal(result.list.find(c => c.name === 'attack').loop, false);
  assert.equal(result.list.length, 3);
  assert.equal(
    sceneAnimations([{ name: 'attack' }], [{ name: 'attack', additive: true }], [], true).list[0].additive,
    false
  );
  assert.equal(
    sceneAnimations([{ name: 'stand' }, { name: 'kinetic_idle' }], [], ['kinetic_idle']).idle,
    'kinetic_idle'
  );
});
test('legacy GLBs gain native attachment metadata without replacing their binary geometry', async () => {
  const source = new SceneSource();
  const file = source.addGlb(
    writeGlb({
      json: {
        asset: { version: '2.0' },
        nodes: [{ name: 'C:\\game\\models\\heroes\\storm_spirit\\storm_spirit.vmdl_c' }],
        animations: [{ name: 'loadout' }]
      },
      bin: new Uint8Array([1, 2, 3, 4])
    }),
    { key: 'hero' }
  );
  const info = source.modelMetadata.get('hero');
  assert.equal(info.model, 'models/heroes/storm_spirit/storm_spirit.vmdl_c');
  source.applyMetadata({
    models: {
      [info.model]: {
        version: 2,
        attachments: { hat: { bones: ['Head.1'], offsets: [[0, 0, 20]], rotations: [[0, 0, 0, 1]], weights: [1] } },
        sequences: [{ name: 'loadout', activity: 'ACT_DOTA_LOADOUT', loop: true }]
      }
    }
  });
  assert.equal(source.manifest.attachments.hero.hat.bones[0], 'Head.1');
  assert.equal(source.manifest.animations.idle, 'loadout');
  const adapted = new Uint8Array(await (await fetch(source.url(file))).arrayBuffer());
  assert(adapted.length > 0);
  source.dispose();
  assert.equal(
    sourceModel({ nodes: [{ name: 'models/items/storm/hat.vmdl_c.hat_mesh' }] }),
    'models/items/storm/hat.vmdl_c'
  );
});
test('metadata sidecars are cached independently of model exports, and requests cannot traverse paths', async () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'viewer-metadata-'));
  fs.writeFileSync(path.join(root, 'bridge'), 'stub');
  let calls = 0;
  const store = { read: () => Buffer.from('model') },
    config = { assetBridge: 'bridge', archives: [] },
    run = async (_, args) => {
      calls++;
      const r = JSON.parse(fs.readFileSync(args[0], 'utf8'));
      assert(r.skipModel);
      assert.equal(r.materials, false);
      fs.writeFileSync(
        r.output,
        JSON.stringify({
          models: Object.fromEntries(
            r.metadataModels.map(model => [model, { version: 2, attachments: { hat: { bones: ['head'] } } }])
          ),
          warnings: []
        })
      );
    };
  try {
    const service = new ViewerMetadata(root, config, store, run),
      model = 'models/heroes/storm_spirit/storm_spirit.vmdl_c';
    const a = await service.get([model]);
    assert(a.models[model].attachments.hat);
    await service.get([model]);
    assert.equal(calls, 1);
    await new ViewerMetadata(root, config, store, run).get([model]);
    assert.equal(calls, 1);
    await assert.rejects(service.get(['models/../../config.vmdl_c']), /Invalid metadata/);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});
test('loadout spawn is never selected as the looping idle when an ACT_DOTA_IDLE clip exists', () => {
  const selected = sceneAnimations(
    [{ name: 'loadout_spawn' }, { name: 'idle_anim' }, { name: 'idle' }],
    [
      { name: 'loadout_spawn', activity: 'ACT_DOTA_SPAWN', loop: false, modifiers: ['loadout'] },
      { name: 'idle_anim', activity: 'ACT_DOTA_IDLE', loop: true },
      { name: 'idle', activity: 'ACT_DOTA_IDLE_STATUE', loop: true }
    ]
  );
  assert.equal(selected.idle, 'idle_anim');
  assert.equal(selected.list[0].name, 'idle_anim');
  assert.equal(selected.list.find(c => c.name === 'loadout_spawn').loop, false);
});
test('Earthshaker effigy pose never overrides an ordinary idle, even when tagged as loadout', () => {
  const clips = [{ name: 'es_arc_loadout_effigy' }, { name: 'es_arc_idle' }, { name: 'es_arc_debut' }],
    meta = [
      { name: 'es_arc_loadout_effigy', activity: 'ACT_DOTA_LOADOUT', loop: true },
      { name: 'es_arc_idle', activity: 'ACT_DOTA_IDLE', loop: true }
    ];
  const a = sceneAnimations(clips, meta, ['es_arc_loadout_effigy']);
  assert.equal(a.idle, 'es_arc_idle');
  assert.equal(a.list[0].name, 'es_arc_idle');
  assert(a.list.some(c => c.name === 'es_arc_loadout_effigy'));
});

test('legacy Windranger arcana exports request attachment metadata from the real body and wearable', async () => {
  const { createViewerMetadataProvider } = await import('../public/viewer/metadata-provider.mjs');
  const base = 'models/heroes/windrunner/',
    item = 'models/items/windrunner/sylvan_cascade/sylvan_cascade.vmdl_c',
    body = 'models/items/windrunner/windrunner_arcana/wr_arcana_base.vmdl_c';
  const hero = {
    model: base + 'windrunner.vmdl_c',
    defaultSlotModels: { back: base + 'windrunner_cape.vmdl_c' },
    items: [{ id: 'game-6687', gameItemId: '6687', slot: 'back', model: item }]
  };
  let requested;
  const provider = createViewerMetadataProvider(
    async (_, q) => {
      requested = q.models;
      return {
        models: Object.fromEntries(
          q.models.map(m => [
            m,
            {
              attachments:
                m === item ? { attach_cape: { bones: ['cape_R0C1'] } } : { attach_ankle_l: { bones: ['ankle_L'] } }
            }
          ])
        )
      };
    },
    () => hero,
    {
      published: createModelMetadata(async url => ({ ok: true, json: async () => JSON.parse(fs.readFileSync(url)) }))
    }
  );
  const models = [
    { owner: 'hero', itemId: 'arcana:windrunner:body', model: hero.model, metadata: {}, animations: [] },
    { owner: 'back', itemId: 'game-6687', model: hero.defaultSlotModels.back, metadata: {}, animations: [] }
  ];
  const result = await provider({ heroId: 'windrunner', models });
  assert.deepEqual(requested, [body, item]);
  assert(result.models[item].attachments.attach_cape);
  assert(result.models[body].attachments.attach_ankle_l);
  const refit = 'models/items/windrunner/authored_refit.vmdl_c';
  const explicit = {
    owner: 'back',
    itemId: 'game-6687',
    model: refit,
    modelExplicit: true,
    metadata: {},
    animations: []
  };
  await provider({ heroId: 'windrunner', models: [explicit] });
  assert.equal(explicit.model, refit);
});
