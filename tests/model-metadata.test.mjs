import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createViewerMetadataProvider } from '../public/viewer/metadata-provider.mjs';
import { createModelMetadata } from '../public/viewer/model-metadata.mjs';
import { SceneSource, applyParticleBinding, writeGlb } from '../public/viewer/scene-source.mjs';

const published = createModelMetadata(async url => ({ ok: true, json: async () => JSON.parse(await readFile(url)) }));
const mask = 'models/items/juggernaut/arcana/juggernaut_arcana_mask.vmdl_c';
const info = (model = mask) => ({ model, modelExplicit: true, owner: 'head', animations: [], metadata: {} });
const request = models => ({ heroId: 'juggernaut', models });

test('the site places effects by itself while the server is away', async () => {
  const offline = createViewerMetadataProvider(
    async () => {
      throw Error('offline');
    },
    () => null,
    { published }
  );
  const result = await offline(request([info()]));
  const head = result.models[mask].attachments.attach_head;
  assert.deepEqual(head.bones, ['head']);
  assert.equal(head.rotations[0].length, 4);
  assert.ok(Object.values(result.particleBindings).some(row => row.control_points));
  await assert.rejects(offline(request([info('models/items/juggernaut/new_unpublished.vmdl_c')])), /offline/);
});
test('a silent server does not hold the preview, and its answer wins once it comes', async () => {
  let answer;
  const provider = createViewerMetadataProvider(
    () => new Promise(done => (answer = done)),
    () => null,
    { published, wait: 5 }
  );
  assert.ok((await provider(request([info()]))).models[mask].attachments.attach_head);
  answer({ models: { [mask]: { attachments: {}, materials: { native: {} } } } });
  await new Promise(setImmediate);
  assert.ok((await provider(request([info()]))).models[mask].materials.native);
});
test('items_game moves an effect its author left on another point, and keeps the offsets of the same one', () => {
  const kept = { m_iControlPoint: 1, m_attachmentName: 'attach_head', m_vecOffset: [1, 2, 3] };
  const def = {
    m_controlPointConfigurations: [{ m_name: 'preview', m_drivers: [{ m_attachmentName: 'attach_weapon' }, kept] }]
  };
  applyParticleBinding(def, {
    attach_entity: 'self',
    control_points: {
      0: { control_point_index: '0', attach_type: 'point_follow', attachment: 'attach_blade' },
      1: { control_point_index: '1', attach_type: 'point_follow', attachment: 'attach_head' }
    }
  });
  const [first, second] = def.m_controlPointConfigurations[0].m_drivers;
  assert.equal(first.m_attachmentName, 'attach_blade');
  assert.equal(second, kept);
});
test('an arcana part published under a stock name takes the points of its own model', async () => {
  const provider = createViewerMetadataProvider(
    async () => ({}),
    () => null,
    { published }
  );
  const head = { itemId: 'arcana:spectre:head', model: 'models/heroes/spectre/spectre_hat.vmdl_c', animations: [] };
  const result = await provider({ heroId: 'spectre', models: [head] });
  assert.equal(head.model, 'models/items/spectre/spectre_arcana/spectre_arcana_head.vmdl_c');
  assert.ok(result.models[head.model].attachments.attach_head_fx);
});
test('a model drawn by particles is blended by the flags of its own game material', () => {
  const material = IntParams => ({
    name: 'wind',
    alphaMode: 'MASK',
    pbrMetallicRoughness: { baseColorTexture: { index: 0 } },
    extras: { vmat: { IntParams } }
  });
  const source = new SceneSource();
  source.addGlb(
    writeGlb({
      json: {
        asset: { version: '2.0' },
        images: [{ uri: 'data:image/png;base64,AA==' }],
        textures: [{ source: 0 }],
        materials: [material({ F_ADDITIVE_BLEND: 1, F_ALPHA_TEST: 1 }), material({ F_TRANSLUCENT: 1 }), material({})]
      },
      bin: new Uint8Array()
    }),
    { key: 'fx', owner: 'fx', register: false }
  );
  const [swirl, glass, leaf] = Object.values(source.manifest.materials);
  assert.equal(swirl.additive, true);
  assert.equal(glass.translucent, true);
  assert.ok(!leaf.additive && !leaf.translucent);
});
test('the back of a face is drawn only where the game draws it', () => {
  const source = new SceneSource(),
    material = (name, extras, doubleSided) => ({
      name,
      extras,
      doubleSided,
      pbrMetallicRoughness: { baseColorTexture: { index: 0 } }
    });
  source.addGlb(
    writeGlb({
      json: {
        asset: { version: '2.0' },
        images: [{ uri: 'data:image/png;base64,AA==' }],
        textures: [{ source: 0 }],
        materials: [
          material('shell', { vmat: { IntParams: { F_ALPHA_TEST: 1 } } }),
          material('cape', { vmat: { IntParams: { F_RENDER_BACKFACES: 1 } } }, true),
          material('unknown')
        ]
      },
      bin: new Uint8Array()
    }),
    { key: 'part', owner: 'fx', register: false }
  );
  const sides = Object.values(source.manifest.materials).map(m => !!m.oneSided);
  assert.deepEqual(sides, [true, false, false]);
});
