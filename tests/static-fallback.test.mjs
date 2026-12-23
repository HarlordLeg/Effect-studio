import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createPageWorker } from '../public/static-fallback.mjs';
const source = fs.readFileSync(new URL('../public/static-worker.mjs', import.meta.url), 'utf8');
const config = { serverUrl: 'https://api.test/', siteKey: 'public', assetsUrl: 'https://assets.test/' };
function start(answers) {
  const worker = createPageWorker(source, {
    scope: 'https://site.test/',
    fetcher: async url => {
      const value = answers[String(url?.url ?? url)];
      if (value === undefined) throw Error('Unexpected network request: ' + (url?.url ?? url));
      return Response.json(value);
    }
  });
  worker.configure(config);
  return worker;
}
test('the service worker source answers the catalog inside the page', async () => {
  const worker = start({
    'https://assets.test/manifest.json': { catalog: 'assets/catalog.json' },
    'https://assets.test/assets/catalog.json': { heroes: [{ id: 'axe' }] }
  });
  const response = await worker.request(new Request('https://site.test/api/catalog'));
  assert.equal((await response.json()).heroes[0].id, 'axe');
});
test('the page worker leaves ordinary files and other sites alone', () => {
  const worker = start({});
  assert.equal(worker.request(new Request('https://site.test/app.mjs')), null);
  assert.equal(worker.request(new Request('https://other.test/api/catalog')), null);
});
test('cosmetics fall back to the published copy when the server is out of reach', async () => {
  const worker = start({
    'https://assets.test/manifest.json': { cosmetics: 'assets/cosmetics.json' },
    'https://assets.test/assets/cosmetics.json': { items: [{ id: 'ward' }] }
  });
  const response = await worker.request(new Request('https://site.test/api/cosmetics?view=browser'));
  assert.equal((await response.json()).items[0].id, 'ward');
});
