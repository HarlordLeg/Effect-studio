import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { EditorBuildService } from '../lib/editor/build-service.mjs';
// A recolored build puts the player's edits in a store of its own, and an arcana
// template lays another one over it. The closure read the lower store, so the
// Spectre arcana was built on the stock body: with Transversant Soul it failed
// ("Hero model does not match activity request"), without it nobody was told.
test('a store laid over the recolored one supplies its own files to the dependency closure', async () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'des-recolor-store-'));
  try {
    const resource = tag => {
      const b = Buffer.alloc(20);
      b.writeUInt32LE(20);
      b.writeUInt32LE(tag, 16);
      return b;
    };
    const body = 'models/heroes/test/test.vmdl_c',
      particle = 'particles/test.vpcf_c',
      stock = resource(1),
      template = resource(2),
      colored = resource(3);
    let files;
    const builder = {
      root,
      catalog: { heroes: [] },
      cosmeticChoice: () => ({ hero: { id: 'test' }, item: { id: 'a', slot: 'head' }, effects: [] }),
      store: { archives: [], read: name => (name === body || name === particle ? stock : null), closure: () => {} },
      async assemble() {
        const store = Object.create(this.store);
        store.read = name => (name === body ? template : this.store.read(name));
        files = store.closure([body, particle]).files;
        return new Map([[body, template]]);
      }
    };
    const service = new EditorBuildService(builder);
    service.particles = { apply: async () => colored };
    await service.build(
      { log: [] },
      {
        selections: [{ heroId: 'test', itemId: 'a', slot: 'head' }],
        resources: [{ path: particle, edits: [{ op: 'color' }] }]
      }
    );
    assert.deepEqual(files.get(body), template);
    assert.deepEqual(files.get(particle), colored);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});
