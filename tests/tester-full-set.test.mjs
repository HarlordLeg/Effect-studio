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
import path from 'node:path';
import os from 'node:os';
import { testerHostPlan, applyTesterHosts } from '../lib/tester/build.mjs';
const host = 'models/heroes/test/test.vmdl_c';
const choice = (slot, extra = {}) => ({
  hero: { id: 'test', model: host },
  item: {
    id: 'item-' + slot,
    model: 'models/items/test/' + slot + '.vmdl_c',
    replacesModel: 'models/heroes/test/' + slot + '.vmdl_c',
    slot,
    ...extra
  },
  effects: []
});
const contents = rows =>
  new Map(rows.map(c => [c.item.mergeTarget ?? c.item.replacesModel, modelResource('patched:' + c.item.id)]));
test('full-set planner includes every standalone slot without needing an effect, including mount and unfamiliar slots', () => {
  const rows = ['weapon', 'head', 'back', 'mount', 'weapon2', 'custom_slot'].map(s => choice(s)),
    plan = testerHostPlan(rows, contents(rows));
  assert.equal(plan.groups.get(host).length, 6);
  assert.equal(plan.coverage.length, 6);
  assert(plan.coverage.every(v => v.kind === 'merged-wearable'));
});
test('full-body profiles are not duplicated; partial profiles join the base hero', () => {
  const full = choice('shoulders', { mergeTarget: host }),
    partial = choice('head', { mergeTarget: 'models/heroes/test/head.vmdl_c' }),
    files = contents([full, partial]);
  const plan = testerHostPlan([full, partial], files, [{ host }, { host: partial.item.mergeTarget }]);
  assert.equal(plan.coverage[0].kind, 'profile-merged');
  assert.equal(plan.groups.get(host).length, 1);
  assert.equal(plan.groups.get(host)[0].target, partial.item.mergeTarget);
  assert.throws(() => testerHostPlan([full], files), /Профиль/);
  assert.throws(() => testerHostPlan([partial], files), /профиль/i);
});
test('missing models fail; separate entities and base models have explicit coverage', () => {
  const a = choice('head');
  assert.throws(() => testerHostPlan([a], new Map()), /отсутствует/);
  const unit = choice('summon', { setEntity: true }),
    plan = testerHostPlan([unit], contents([unit]));
  assert.equal(plan.coverage[0].kind, 'entity-model');
  assert.equal(plan.groups.size, 0);
  assert.equal(plan.warnings.length, 1);
  const body = choice('hero_base', { replacesModel: host });
  assert.equal(testerHostPlan([body], contents([body])).coverage[0].kind, 'base-model');
});
async function execute(mode) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'tester-full-set-')),
    rows = [choice('head'), choice('weapon2')],
    files = contents(rows),
    before = new Map(files),
    targets = new Set(),
    roots = [],
    job = {};
  let manifest,
    requests = 0;
  const builder = {
    root: dir,
    config: { testerBuildV1: true },
    store: { read: n => (n === host ? modelResource('host') : null) },
    run: async (_, args) => {
      if (args[0] === '--capabilities')
        return JSON.stringify({
          immortalRuntimeFixesV1: true,
          testerWearableHostV1: true,
          testerWearableHostV2: true, wearableSnapshotBonesV1: true, wearableSnapshotPosesV1: true,
          testerRuntimeBindingsV3: true,
          testerImporterRootProfilesV4: mode !== 'old'
        });
      requests++;
      manifest = JSON.parse(fs.readFileSync(args[1]));
      for (const h of manifest.hosts) {
        fs.writeFileSync(h.output, 'merged');
        for (const d of h.donors) {
          fs.writeFileSync(d.hidden, 'hidden');
          if (!(mode === 'missing-output' && d.slot === 'weapon2')) fs.writeFileSync(d.visible, 'visible');
        }
      }
      fs.writeFileSync(
        manifest.report,
        JSON.stringify({
          version: 2,
          hosts: manifest.hosts.map(h => ({
            host: h.host,
            wearables: h.donors.filter(d => mode !== 'missing-donor' || d.slot !== 'head').map(d => d.target)
          })),
          warnings: []
        })
      );
      return '';
    }
  };
  try {
    const run = () => applyTesterHosts(builder, rows, files, targets, roots, dir, 'patcher', job);
    if (mode === 'ready') {
      await run();
      assert.equal(job.testerBuilder.version, 2);
      assert.equal(job.testerBuilder.coverage.length, 2);
      assert.equal(manifest.hosts[0].donors.length, 2);
      assert(files.has(host));
      assert.equal([...files.keys()].filter(n => n.startsWith('harlord/models/')).length, 2);
      assert(targets.has(host));
      assert(roots.includes(host));
    } else {
      await assert.rejects(
        run(),
        mode === 'old' ? /testerWearableHostV2/ : mode === 'missing-output' ? /Не создан/ : /пропустил/
      );
      assert.deepEqual(files, before);
      assert.equal(targets.size, 0);
      assert.deepEqual(roots, []);
      if (mode === 'old') assert.equal(requests, 0);
    }
    assert.equal(fs.readdirSync(dir).length, 0);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}
test('tester v2 transfers unbound full sets and publishes results atomically', () => execute('ready'));
test('old patcher cannot perform a partial full-set build', () => execute('old'));
test('missing donor report leaves the package intact', () => execute('missing-donor'));
test('missing native output leaves files, targets and roots intact', () => execute('missing-output'));

test('invisible Axe Unleashed placeholders transfer metadata without importing the cube skeleton', () => {
  const hidden = choice('weapon', { model: 'models/development/invisiblebox.vmdl_c' }),
    visible = choice('head');
  const plan = testerHostPlan([hidden, visible], contents([hidden, visible]));
  const donors = plan.groups.get(host);
  assert.equal(donors[0].metadataOnly, true);
  assert.equal(donors[1].metadataOnly, undefined);
  assert.equal(plan.coverage.length, 2);
});

test('Beastmaster snapshot carriers are processed without requiring a wearable reference', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'tester-beast-')),
    rows = [choice('weapon')],
    files = contents(rows),
    names = [
      'bm_weapon_2021_crimson_ambient',
      'bm_weapon_2021_crimson_ambient_blade_l',
      'bm_weapon_2021_crimson_ambient_blade_r',
      'bm_weapon_2021_crimson_ambient_ghost',
      'bm_weapon_2021_crimson_ambient_ghost_r'
    ].map(n => 'particles/econ/items/beastmaster/bm_crimson_2021/' + n + '.vpcf_c');
  const resource = Buffer.alloc(16);
  for (const n of names) files.set(n, resource);
  const builder = {
    root: dir,
    config: { testerBuildV1: true },
    store: { read: () => modelResource('hero') },
    run: async (_, args) => {
      if (args[0] === '--capabilities')
        return JSON.stringify({
          immortalRuntimeFixesV1: true,
          testerWearableHostV2: true, wearableSnapshotBonesV1: true, wearableSnapshotPosesV1: true,
          testerRuntimeBindingsV3: true,
          testerImporterRootProfilesV4: true
        });
      const q = JSON.parse(fs.readFileSync(args[1]));
      assert.equal(q.particles.length, 5);
      for (const p of q.particles) fs.copyFileSync(p.input, p.output);
      for (const h of q.hosts) {
        fs.writeFileSync(h.output, 'hero');
        for (const d of h.donors) {
          fs.writeFileSync(d.hidden, 'hidden');
          fs.writeFileSync(d.visible, 'visible');
        }
      }
      fs.writeFileSync(
        q.report,
        JSON.stringify({
          version: 2,
          hosts: q.hosts.map(h => ({ host: h.host, wearables: h.donors.map(d => d.target) })),
          warnings: []
        })
      );
      return '';
    }
  };
  try {
    await applyTesterHosts(builder, rows, files, new Set(), [], dir, 'native', {});
    for (const n of names) assert(files.get(n).equals(resource));
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
test('Pudge bare arm invisiblebox stays metadata-only without accepting arbitrary cube roots', () => {
  const row = choice('arms', { model: 'models/development/invisiblebox.vmdl_c' });
  assert.equal(testerHostPlan([row], contents([row])).groups.get(host)[0].metadataOnly, true);
  const real = choice('arms', { model: 'models/items/test/cube.vmdl_c' });
  assert.equal(testerHostPlan([real], contents([real])).groups.get(host)[0].metadataOnly, undefined);
});

test('Terrorblade Metamorphosis stays on its transformation model path', () => {
  const hero = { id: 'terrorblade', model: 'models/heroes/terrorblade/terrorblade.vmdl_c' };
  const demon = { ...choice('demon', { replacesModel: 'models/heroes/terrorblade/demon.vmdl_c' }), hero };
  const weapon = { ...choice('weapon', { replacesModel: 'models/heroes/terrorblade/weapon.vmdl_c' }), hero };
  const plan = testerHostPlan([demon, weapon], contents([demon, weapon]));
  assert.deepEqual(
    plan.groups.get(hero.model).map(d => d.slot),
    ['weapon']
  );
  assert.equal(plan.coverage[0].kind, 'transformation-model');
  assert.throws(() => testerHostPlan([demon], new Map()), /Metamorphosis/);
});

test('a hero-launched root referenced only by a donor is processed with its resource name', async () => {
  const particle = 'particles/items/root_only.vpcf_c',
    name = particle.replace(/_c$/, ''),
    text = Buffer.from(name + '\0'),
    rerl = Buffer.alloc(24 + text.length);
  rerl.writeUInt32LE(8);
  rerl.writeUInt32LE(1, 4);
  rerl.writeBigInt64LE(8n, 16);
  text.copy(rerl, 24);
  const model = Buffer.alloc(28 + rerl.length);
  model.writeUInt32LE(model.length);
  model.writeUInt16LE(12, 4);
  model.writeUInt32LE(8, 8);
  model.writeUInt32LE(1, 12);
  model.write('RERL', 16);
  model.writeUInt32LE(8, 20);
  model.writeUInt32LE(rerl.length, 24);
  rerl.copy(model, 28);
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'tester-root-only-')),
    row = choice('weapon'),
    files = new Map([
      [row.item.replacesModel, model],
      [particle, modelResource()]
    ]);
  const builder = {
    root: dir,
    config: { testerBuildV1: true },
    store: { read: () => modelResource() },
    run: async (_, args) => {
      if (args[0] === '--capabilities')
        return JSON.stringify({
          testerWearableHostV2: true, wearableSnapshotBonesV1: true, wearableSnapshotPosesV1: true,
          testerImporterRootProfilesV4: true,
          immortalRuntimeFixesV1: true
        });
      const q = JSON.parse(fs.readFileSync(args[1]));
      assert.equal(q.particles.length, 1);
      assert.equal(q.particles[0].name, particle);
      for (const h of q.hosts) {
        fs.writeFileSync(h.output, 'merged');
        for (const d of h.donors) {
          fs.copyFileSync(d.input, d.hidden);
          fs.copyFileSync(d.input, d.visible);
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
    await applyTesterHosts(builder, [row], files, new Set(), [], dir, 'native', {});
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
