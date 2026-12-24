import { fileURLToPath } from 'node:url';
import { localArcanaTest } from './helpers/local-arcana-template.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { addWindrunnerWardrobe } from '../lib/windrunner-wardrobe.mjs';
import { applyHeroSet } from '../public/hero-sets.mjs';
import { expandedArcanaChoices } from '../lib/expanded-arcanas.mjs';
import { needsWindrunnerFocusFire, applyWindrunnerFocusFire } from '../lib/windrunner-focusfire.mjs';
const items = JSON.parse(fs.readFileSync(new URL('./fixtures/new-arcana-economy.json', import.meta.url)));
const hero = () => ({
  id: 'windrunner',
  npcName: 'npc_dota_hero_windrunner',
  model: 'models/heroes/windrunner/windrunner.vmdl_c',
  items: [],
  defaultSlotModels: Object.fromEntries(
    ['head', 'shoulder', 'back', 'offhand_weapon', 'weapon'].map(s => [s, 'models/heroes/windrunner/' + s + '.vmdl_c'])
  )
});
test('Fluttering Breeze restores five real ordinary items and offers separate ordinary/arcana presets', () => {
  const h = hero();
  addWindrunnerWardrobe([h], { items }, () => true);
  assert.equal(h.items.length, 5);
  assert.equal(h.items.find(i => i.gameItemId === '19142').slot, 'weapon');
  assert.equal(h.sets.length, 2);
  const ordinary = applyHeroSet(h, 'windrunner-fluttering-breeze'),
    arcana = applyHeroSet(h, 'windrunner-fluttering-breeze-arcana');
  assert.equal(ordinary.arcana, null);
  assert.deepEqual(arcana.arcana, { style: 0 });
  assert.equal(ordinary.selected.size, 5);
  assert.equal(arcana.selected.size, 5);
  addWindrunnerWardrobe([h], { items }, () => true);
  assert.equal(h.items.length, 5);
  assert.equal(h.sets.length, 2);
});
test('Fluttering Breeze never invents unavailable model files or partial full sets', () => {
  const h = hero();
  addWindrunnerWardrobe([h], { items }, n => !n.includes('fluttering_breeze_weapon'));
  assert.equal(h.items.length, 4);
  assert.equal(h.sets?.length ?? 0, 0);
});
test('both Windranger arcana styles resolve all five Fluttering Breeze parts to authored arcana refits', () => {
  const h = hero();
  addWindrunnerWardrobe([h], { items }, () => true);
  const b = { catalog: { heroes: [h] }, expandedArcanaEconomy: { items }, store: { has: () => true } };
  for (const style of [0, 1]) {
    const rows = expandedArcanaChoices(b, 'windrunner', {
      style,
      items: Object.fromEntries(h.items.map(i => [i.slot, i.id]))
    });
    for (const item of h.items) {
      const chosen = rows.find(r => r.item.id === item.id);
      assert.ok(chosen, item.id);
      assert.match(chosen.item.model, /_arcana\.vmdl_c$/);
    }
  }
});
const stock = Buffer.alloc(8, 7),
  store = { read: name => (name === hero().model ? stock : null) };
test('Focus Fire patch only runs for an arcana body, requires native support and cleans temporary input files', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'wr-focus-test-')),
    h = hero(),
    rows = [{ hero: h, item: { id: 'arcana:windrunner:body', slot: 'hero_base' } }],
    original = Buffer.alloc(20, 1),
    files = new Map([[h.model, original]]);
  try {
    assert.equal(needsWindrunnerFocusFire([{ hero: h, item: { id: 'game-19142', slot: 'weapon' } }]), false);
    assert.equal(needsWindrunnerFocusFire(rows), true);
    await assert.rejects(
      () =>
        applyWindrunnerFocusFire(
          { root: dir, store, run: async () => JSON.stringify({}) },
          rows,
          files,
          dir,
          'patcher'
        ),
      /windrunnerFocusFireV3/
    );
    assert.equal(files.get(h.model), original);
    const b = {
      root: dir,
      store,
      run: async (exe, args) => {
        if (args[0] === '--capabilities') return JSON.stringify({ windrunnerFocusFireV3: true });
        assert.equal(args[0], '--windrunner-focusfire');
        const q = JSON.parse(fs.readFileSync(args[1]));
        assert.equal(
          q.template,
          fileURLToPath(new URL('../lib/arcana-templates/windrunner-focusfire.vmdl_c', import.meta.url))
        );
        assert.match(q.template, /windrunner-focusfire.vmdl_c$/);
        assert.ok(fs.readFileSync(q.hero).equals(stock), 'sequence conditions come from the installed hero');
        fs.writeFileSync(q.output, Buffer.alloc(24, 2));
      }
    };
    assert.equal(await applyWindrunnerFocusFire(b, rows, files, dir, 'patcher'), true);
    assert.equal(files.get(h.model).length, 24);
    assert.deepEqual(fs.readdirSync(dir), []);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('both selected arcana styles run the same animation-only patch; ordinary Windranger stays untouched', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'wr-styles-'));
  try {
    for (const style of [0, 1]) {
      const h = hero(),
        row = { hero: h, item: { id: 'arcana:windrunner:body', slot: 'hero_base', arcanaStyle: style } },
        original = Buffer.alloc(24, style + 1),
        files = new Map([[h.model, original]]);
      let calls = 0;
      const builder = {
        root: dir,
        store,
        run: async (exe, args) => {
          if (args[0] === '--capabilities') return JSON.stringify({ windrunnerFocusFireV3: true });
          calls++;
          const q = JSON.parse(fs.readFileSync(args[1]));
          assert.ok(fs.readFileSync(q.input).equals(original));
          fs.copyFileSync(q.input, q.output);
        }
      };
      assert.equal(await applyWindrunnerFocusFire(builder, [row], files, dir, 'patcher'), true);
      assert.equal(calls, 1);
      assert.ok(files.get(h.model).equals(original));
      assert.deepEqual(fs.readdirSync(dir), []);
    }
    assert.equal(
      await applyWindrunnerFocusFire(
        {
          run: () => {
            throw Error('must not run');
          }
        },
        [],
        new Map(),
        dir,
        'patcher'
      ),
      false
    );
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
localArcanaTest(
  'Focus Fire template contains animation blocks and compatibility metadata, without model geometry or physics',
  ['windrunner-focusfire.vmdl_c'],
  () => {
    const bytes = fs.readFileSync(new URL('../lib/arcana-templates/windrunner-focusfire.vmdl_c', import.meta.url));
    assert.equal(bytes.readUInt32LE(0), bytes.length);
    const types = [];
    for (let i = 0; i < bytes.readUInt32LE(12); i++) {
      const p = 16 + i * 12,
        start = p + 4 + bytes.readUInt32LE(p + 4),
        size = bytes.readUInt32LE(p + 8);
      assert.ok(start + size <= bytes.length);
      types.push(bytes.toString('ascii', p, p + 4));
    }
    assert.deepEqual(types.sort(), ['AGRP', 'ANIM', 'ASEQ', 'DATA']);
  }
);
