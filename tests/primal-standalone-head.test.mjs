import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {
  configureModelMerging,
  preferSelectedWearableModels,
  mergeHostRoots,
  finalizeModelMerges
} from '../lib/model-merge.mjs';
const body = 'models/heroes/primal_beast/primal_beast_base.vmdl_c',
  arms = 'models/heroes/primal_beast/primal_beast_armor.vmdl_c',
  model = 'models/items/primal_beast/frostivus_pb/frostivus_pb_head.vmdl_c';
function resource(label) {
  const b = Buffer.alloc(16 + label.length);
  b.writeUInt32LE(b.length);
  b.writeUInt32LE(8, 8);
  b.write(label, 16);
  return b;
}
function fixture() {
  const head = {
      id: 'game-24736',
      slot: 'head',
      model,
      nativeOverrides: { skin: 0, bodySkin: 1, particles: ['native-head'] }
    },
    arm = { id: 'custom-arms', slot: 'arms', model: 'models/items/primal/arms.vmdl_c' },
    hero = {
      id: 'primal_beast',
      model: body,
      defaultSlotModels: { arms },
      embeddedWearableSlots: ['head'],
      items: [head, arm]
    };
  configureModelMerging({ heroes: [hero] }, { read: () => null });
  return { hero, head, arm };
}
test('confirmed Snowbeast head stays standalone while selected arms merge into the body', () => {
  const { hero, head, arm } = fixture();
  assert.equal(head.primalSeparateHead, true);
  assert.equal(head.replacesModel, arms);
  assert.equal(head.mergeTarget, undefined);
  assert.equal(head.nativeOverrides.bodySkin, 1);
  const rows = preferSelectedWearableModels([
    { hero, item: head },
    { hero, item: arm }
  ]);
  assert.equal(rows[1].item.mergeTarget, body);
  assert.equal(arm.mergeTarget, undefined);
  assert.ok(mergeHostRoots([{ hero, item: head }]).includes(body));
  assert.equal(preferSelectedWearableModels([{ hero, item: arm }])[0].item.mergeTarget, undefined);
});
test('head-only builds merge actual original arms, never the head already stored under the arms alias', async () => {
  const { hero, head } = fixture(),
    dir = fs.mkdtempSync(path.join(os.tmpdir(), 'pb-standalone-'));
  try {
    const files = new Map([
        [arms, resource('standalone-head')],
        [body, resource('base-body')]
      ]),
      roots = [arms],
      job = {};
    const builder = {
      root: dir,
      store: {
        read: n => {
          assert.equal(n, arms);
          return resource('ORIGINAL ARMS');
        }
      },
      run: async (_, args) => {
        if (args[0] === '--capabilities') return JSON.stringify({ modelMergeV5: true, modelMergeWornSlotsV1: true });
        const q = JSON.parse(fs.readFileSync(args[1]));
        assert.equal(fs.readFileSync(q.input).subarray(16).toString(), 'base-body');
        assert.equal(q.donors.length, 1);
        assert.deepEqual(q.wornSlots, ['head']);
        assert.equal(fs.readFileSync(q.donors[0].input).subarray(16).toString(), 'ORIGINAL ARMS');
        fs.writeFileSync(q.output, resource('body-plus-original-arms'));
      }
    };
    await finalizeModelMerges(builder, [{ hero, item: head }], files, roots, dir, 'patcher', job);
    assert.equal(files.get(arms).subarray(16).toString(), 'standalone-head');
    assert.equal(files.get(body).subarray(16).toString(), 'body-plus-original-arms');
    assert.equal(job.modelMerges.length, 1);
    assert.deepEqual(fs.readdirSync(dir), []);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
