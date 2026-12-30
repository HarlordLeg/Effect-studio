function modelResource(label = '') {
  const header = Buffer.alloc(16);
  header.writeUInt32LE(16 + Buffer.byteLength(label));
  header.writeUInt16LE(12, 4);
  header.writeUInt32LE(8, 8);
  return Buffer.concat([header, Buffer.from(label)]);
}
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { prepareOgreArcanaPreview } from '../lib/ogre-arcana-preview.mjs';
import { requiresMountedArchivePreview } from '../lib/admin-unreleased-sets.mjs';
import { publicArcanaChoice } from '../lib/public-arcanas.mjs';
import { Vpk } from '../lib/vpk.mjs';
import { applyTesterHosts } from '../lib/tester/build.mjs';
const economy = JSON.parse(fs.readFileSync(new URL('./fixtures/new-arcana-economy.json', import.meta.url)));
for (const style of [0, 1])
  test(`Ogre Pisces preview locks the same bodygroups as the VPK, style ${style}`, async () => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'ogre-preview-')),
      base = 'models/heroes/ogre_magi/ogre_magi.vmdl_c',
      source = 'models/items/ogre_magi/ogre_arcana/ogre_magi_arcana.vmdl_c';
    const head = {
      id: 'pisces-head',
      name: 'Pisces Gemini - Head',
      slot: 'head',
      model: 'models/items/ogre_magi/pisces/head.vmdl_c',
      nativeOverrides: {
        entries: [],
        particles: [],
        particleBindings: [],
        particleReplacements: {},
        bodygroups: [
          { model: source, name: 'mount', value: 1 },
          { model: source, name: 'heads', value: 1 },
          { model: base, name: 'heads', value: 1 }
        ]
      }
    };
    const hero = {
        id: 'ogre_magi',
        model: base,
        defaultSlotModels: { head: 'models/heroes/ogre_magi/ogre_magi_hats.vmdl_c' },
        items: [head]
      },
      builder = {
        root,
        config: { patcher: 'patcher' },
        catalog: { heroes: [hero] },
        expandedArcanaEconomy: { items: economy },
        store: { has: () => true, read: () => Buffer.from('original') },
        run: async (_, args) => {
          assert.equal(args[0], '--model-mesh-groups');
          const q = JSON.parse(fs.readFileSync(args[1]));
          assert.deepEqual(q.bodygroups, { mount: 1, heads: 1 });
          fs.writeFileSync(q.output, 'selected-bodygroups');
          return '';
        }
      };
    try {
      const marker = publicArcanaChoice(builder, { heroId: hero.id, arcana: { style } }),
        result = await prepareOgreArcanaPreview(builder, { hero }, [marker, { hero, item: head, effects: [] }], root);
      assert.equal(result.hero.model, source);
      const body = result.rows.find(r => r.item.slot === 'hero_base');
      assert.equal(body.item.previewHiddenGeometry, true);
      assert(result.rows.some(r => r.item.id === head.id && !r.item.previewHiddenGeometry));
      assert.equal(new Vpk(result.overlay.file).read(source).toString(), 'selected-bodygroups');
      assert(result.rows.every(r => r.arcanaOverlay.key === result.overlay.key));
      assert.equal(fs.readdirSync(root).filter(n => n.startsWith('ogre-')).length, 0);
    } finally {
      fs.rmSync(root, { recursive: true, force: true });
    }
  });
test('Ogre arcana bypasses generic static preview; ordinary Ogre does not', () => {
  const catalog = { heroes: [{ id: 'ogre_magi', items: [] }] };
  assert(requiresMountedArchivePreview(catalog, { selections: [{ heroId: 'ogre_magi', arcana: { style: 0 } }] }));
  assert(!requiresMountedArchivePreview(catalog, { selections: [{ heroId: 'ogre_magi', itemId: 'hat' }] }));
});
test('new MK host pass processes its root particles even without a base-wearable RERL reference', async () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'mk-alias-')),
    host = 'models/heroes/monkey_king/monkey_king.vmdl_c',
    target = 'models/heroes/monkey_king/monkey_king_hair.vmdl_c',
    model = 'models/items/monkey_king/mk_ti9_immortal_head/mk_ti9_immortal_arcana_head.vmdl_c',
    particle =
      'particles/econ/items/monkey_king/mk_ti9_immortal/arcana_death/mk_ti9_immortal_arcana_death_head_ambient.vpcf_c',
    scoped = 'harlord/particles/wearables/test.vpcf_c',
    bytes = Buffer.alloc(16),
    files = new Map([
      [target, modelResource('head')],
      [particle, bytes],
      [scoped, bytes]
    ]);
  const builder = {
    root,
    config: { testerBuildV1: true },
    store: { read: () => modelResource('host') },
    run: async (_, a) => {
      if (a[0] === '--capabilities')
        return JSON.stringify({
          testerWearableHostV2: true, wearableSnapshotBonesV1: true, wearableSnapshotPosesV1: true,
          testerRuntimeBindingsV3: true,
          testerImporterRootProfilesV4: true,
          immortalRuntimeFixesV1: true,
          testerAttachmentNamespacesV1: true
        });
      const q = JSON.parse(fs.readFileSync(a[1]));
      assert.equal(q.particles.length, 2);
      for (const h of q.hosts) {
        fs.writeFileSync(h.output, 'host');
        for (const d of h.donors) {
          fs.writeFileSync(d.hidden, 'hidden');
          fs.writeFileSync(d.visible, 'visible');
        }
      }
      for (const p of q.particles) fs.copyFileSync(p.input, p.output);
      fs.writeFileSync(
        q.report,
        JSON.stringify({
          version: 2,
          hosts: q.hosts.map(h => ({ host: h.host, wearables: h.donors.map(d => d.target) }))
        })
      );
      return '';
    }
  };
  try {
    await applyTesterHosts(
      builder,
      [{ hero: { id: 'monkey_king', model: host }, item: { id: 'head', slot: 'head', model, replacesModel: target } }],
      files,
      new Set(),
      [],
      root,
      'patcher',
      {}
    );
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});
