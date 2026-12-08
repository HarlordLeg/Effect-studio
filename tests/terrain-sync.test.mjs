import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { packVpk } from '../lib/vpk.mjs';
import { cosmeticZip } from '../lib/cosmetic-terrain.mjs';
import { syncTerrains, terrainAssets } from '../lib/terrain-sync.mjs';

const map = text => packVpk(new Map([['maps/dota.vmap_c', Buffer.from(text)]]));
const archive = vpk => cosmeticZip(new Map([['maps/dota.vpk', vpk]]));

function release(zip, digest) {
  const downloads = [];
  const fetchImpl = async url => {
    if (url.startsWith('https://api.github.com/'))
      return Response.json({
        assets: Object.values(terrainAssets).map(name => ({
          name,
          size: zip.length,
          digest: digest ?? 'sha256:' + crypto.createHash('sha256').update(zip).digest('hex'),
          browser_download_url: 'https://example.test/' + name
        }))
      });
    downloads.push(url);
    return new Response(zip);
  };
  return { downloads, fetchImpl };
}

function setup(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'terrain-sync-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const file = path.join(root, 'data/cosmetic-templates/terrain/11171/maps/dota.vpk');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, map('mine'));
  return { root, file, log: () => {} };
}

test('a changed release replaces the map once and keeps the previous one', async t => {
  const { root, file, log } = setup(t);
  const first = release(archive(map('new')));
  const result = await syncTerrains(root, { ...first, log });
  assert.equal(result.updated.length, Object.keys(terrainAssets).length);
  assert.deepEqual(fs.readFileSync(file), map('new'));
  assert.deepEqual(fs.readFileSync(file + '.previous'), map('mine'));

  first.downloads.length = 0;
  await syncTerrains(root, { ...first, log });
  assert.equal(first.downloads.length, 0);

  await syncTerrains(root, { ...release(archive(map('newer'))), log });
  assert.deepEqual(fs.readFileSync(file), map('newer'));
});

test('a damaged download or a broken map leaves the old map in place', async t => {
  const { root, file, log } = setup(t);
  for (const broken of [
    release(archive(map('new')), 'sha256:' + '0'.repeat(64)),
    release(archive(Buffer.from('not a vpk'))),
    release(Buffer.from('not a zip'))
  ]) {
    const result = await syncTerrains(root, { ...broken, log });
    assert.equal(result.updated.length, 0);
    assert.deepEqual(fs.readFileSync(file), map('mine'));
    assert.deepEqual(fs.readdirSync(path.dirname(file)), ['dota.vpk']);
  }
});
