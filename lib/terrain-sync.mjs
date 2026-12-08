// Keeps the ready-made terrain maps equal to the Dota2PornFx "terrains" release.
// The release replaces its archives after a game patch; a map left behind has the
// old geometry, and every terrain or weather build is made on top of it.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import zlib from 'node:zlib';
import { Vpk } from './vpk.mjs';

export const terrainReleaseUrl = 'https://api.github.com/repos/h6rd/Dota2PornFx/releases/tags/terrains';
export const terrainAssets = {
  11171: 'Spring.zip',
  11316: 'TI6.Immortal.Gardens.zip',
  11339: 'TI5.Desert.Terrain.zip',
  11444: 'Winter.zip',
  11476: 'The.Kings.New.Journey.zip',
  11904: 'Autumn.zip',
  11946: 'TI7.Reefs.Edge.zip',
  12022: 'TI8.Emerald.Abyss.zip',
  12289: 'Summer.zip',
  12921: 'TI9.Overgrown.Empire.zip',
  21441: 'TI10.Sanctum.of.the.Divine.zip',
  36257: 'Carnival.zip'
};

export function zipEntry(zip, name) {
  let end = zip.length - 22;
  while (end >= 0 && zip.readUInt32LE(end) !== 0x06054b50) end--;
  if (end < 0) throw new Error('Not a ZIP archive');
  let at = zip.readUInt32LE(end + 16);
  for (let left = zip.readUInt16LE(end + 10); left > 0; left--) {
    const nameLength = zip.readUInt16LE(at + 28);
    if (zip.toString('utf8', at + 46, at + 46 + nameLength) === name) {
      const method = zip.readUInt16LE(at + 10),
        size = zip.readUInt32LE(at + 20),
        local = zip.readUInt32LE(at + 42),
        start = local + 30 + zip.readUInt16LE(local + 26) + zip.readUInt16LE(local + 28),
        body = zip.subarray(start, start + size);
      if (method === 0) return body;
      if (method === 8) return zlib.inflateRawSync(body, { maxOutputLength: 512 * 1024 * 1024 });
      throw new Error('Unsupported ZIP compression: ' + method);
    }
    at += 46 + nameLength + zip.readUInt16LE(at + 30) + zip.readUInt16LE(at + 32);
  }
  throw new Error('No ' + name + ' in the archive');
}

async function request(fetchImpl, url, timeout) {
  const response = await fetchImpl(url, {
    headers: { 'User-Agent': 'terrain-sync' },
    signal: AbortSignal.timeout(timeout)
  });
  if (!response.ok) throw new Error('HTTP ' + response.status + ' for ' + url);
  return response;
}

// The new map replaces the old one only after every file in it has been read back.
function install(file, map) {
  const temporary = file + '.' + crypto.randomBytes(6).toString('hex') + '.tmp';
  fs.mkdirSync(path.dirname(file), { recursive: true });
  try {
    fs.writeFileSync(temporary, map);
    const vpk = new Vpk(temporary);
    if (!vpk.entries.has('maps/dota.vmap_c')) throw new Error('No maps/dota.vmap_c in the map');
    for (const name of vpk.entries.keys()) vpk.read(name);
    if (fs.existsSync(file)) fs.copyFileSync(file, file + '.previous');
    fs.renameSync(temporary, file);
  } finally {
    fs.rmSync(temporary, { force: true });
  }
}

export async function syncTerrains(root, { fetchImpl = fetch, log = console.log } = {}) {
  const templates = path.join(root, 'data', 'cosmetic-templates'),
    stateFile = path.join(templates, 'terrain-sync.json');
  let state = {};
  try {
    state = JSON.parse(fs.readFileSync(stateFile, 'utf8'));
  } catch {}
  const release = await (await request(fetchImpl, terrainReleaseUrl, 60_000)).json();
  const updated = [],
    failed = [];
  for (const [id, name] of Object.entries(terrainAssets)) {
    try {
      const asset = release.assets?.find(a => a.name === name);
      if (!asset) throw new Error('The release has no ' + name);
      const version = asset.digest ?? asset.updated_at + ':' + asset.size,
        file = path.join(templates, 'terrain', id, 'maps', 'dota.vpk');
      if (state[id] === version && fs.existsSync(file)) continue;
      const response = await request(fetchImpl, asset.browser_download_url, 600_000),
        zip = Buffer.from(await response.arrayBuffer());
      if (zip.length !== asset.size) throw new Error('Incomplete download of ' + name);
      if (asset.digest && asset.digest !== 'sha256:' + crypto.createHash('sha256').update(zip).digest('hex'))
        throw new Error('Checksum mismatch for ' + name);
      install(file, zipEntry(zip, 'maps/dota.vpk'));
      state[id] = version;
      fs.writeFileSync(stateFile, JSON.stringify(state, null, 2));
      updated.push(id);
      log('Terrain ' + id + ' updated from ' + name);
    } catch (error) {
      failed.push(id);
      log('Terrain ' + id + ' not updated: ' + error.message);
    }
  }
  return { updated, failed };
}

export function startTerrainSync(root, { minutes = 30, log = console.log, ...options } = {}) {
  let running = false;
  const run = async () => {
    if (running) return;
    running = true;
    try {
      await syncTerrains(root, { log, ...options });
    } catch (error) {
      log('Terrain update check failed: ' + error.message);
    } finally {
      running = false;
    }
  };
  run();
  const timer = setInterval(run, minutes * 60_000);
  timer.unref();
  return () => clearInterval(timer);
}
