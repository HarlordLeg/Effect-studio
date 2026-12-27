import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { muteStockAmbients, obsoleteStockAmbients } from '../lib/stock-ambients.mjs';
import { voiceRules } from '../lib/global-cosmetics.mjs';
const P = 'particles/units/heroes/hero_x/',
  item = (id, slot, particles) => ({
    id,
    slot,
    isDefault: true,
    model: `models/heroes/x/${slot}.vmdl_c`,
    nativeOverrides: { particles: particles.map(p => P + p) }
  }),
  heroes = [
    {
      id: 'x',
      items: [
        item('sword', 'weapon', ['sword_fire.vpcf_c', 'shared.vpcf_c']),
        item('cape', 'back', ['cape_glow.vpcf_c', 'shared.vpcf_c'])
      ]
    }
  ],
  hero = { id: 'x' },
  nunchaku = { hero, item: { id: 'nunchaku', slot: 'weapon', model: 'models/items/x/nunchaku.vmdl_c' } };
// A compiled resource with only a RERL block, enough for references().
function resource(...names) {
  const rows = Buffer.alloc(names.length * 16),
    texts = names.map(n => Buffer.from(n + '\0'));
  let at = rows.length;
  names.forEach((_, i) => {
    rows.writeUInt32LE(at - (i * 16 + 8), i * 16 + 8);
    at += texts[i].length;
  });
  const body = Buffer.concat([Buffer.alloc(8), rows, ...texts]),
    head = Buffer.alloc(28);
  body.writeUInt32LE(8, 0);
  body.writeUInt32LE(names.length, 4);
  head.writeUInt32LE(28 + body.length, 0);
  head.writeUInt32LE(8, 8);
  head.writeUInt32LE(1, 12);
  head.write('RERL', 16, 'ascii');
  head.writeUInt32LE(8, 20);
  head.writeUInt32LE(body.length, 24);
  return Buffer.concat([head, body]);
}
const weapon = ['models/heroes/x/weapon.vmdl_c', resource()];
test('a replaced stock weapon loses its flames, an effect of a kept stock item stays', () => {
  assert.deepEqual(obsoleteStockAmbients(heroes, [nunchaku], new Map([weapon])), [P + 'sword_fire.vpcf_c']);
});
test('nothing is muted while the stock model is not replaced or is what the player chose', () => {
  assert.deepEqual(obsoleteStockAmbients(heroes, [nunchaku], new Map()), []);
  const stock = { hero, item: heroes[0].items[0] };
  assert.deepEqual(obsoleteStockAmbients(heroes, [stock], new Map([weapon])), []);
  const persona = { ...nunchaku, hero: { id: 'x', isPersona: true } };
  assert.deepEqual(obsoleteStockAmbients(heroes, [persona], new Map([weapon])), []);
});
test('an ambient that a packed file starts or already replaces is left alone', () => {
  const host = ['models/heroes/x/x.vmdl_c', resource(P + 'sword_fire.vpcf')];
  assert.deepEqual(obsoleteStockAmbients(heroes, [nunchaku], new Map([weapon, host])), []);
  const own = [P + 'sword_fire.vpcf_c', resource()];
  assert.deepEqual(obsoleteStockAmbients(heroes, [nunchaku], new Map([weapon, own])), []);
});
test('muted ambients are packed as roots and leave no work files', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'des-mute-'));
  try {
    const packed = new Map([weapon]),
      targets = new Set(),
      roots = [],
      job = {};
    const builder = {
      root: dir,
      catalog: { heroes },
      store: { has: () => true, read: () => Buffer.from('stock') },
      run: async (_, args) => {
        if (args[0] === '--capabilities') return '{"particleSuppressionV1":true}';
        for (const f of JSON.parse(fs.readFileSync(args[1])).files) fs.writeFileSync(f.output, 'silent');
        return '';
      }
    };
    await muteStockAmbients(builder, [nunchaku], packed, targets, roots, dir, 'patcher', job);
    assert.equal(packed.get(P + 'sword_fire.vpcf_c').toString(), 'silent');
    assert.deepEqual(roots, [P + 'sword_fire.vpcf_c']);
    assert.deepEqual(job.mutedStockAmbients, roots);
    assert.deepEqual(fs.readdirSync(dir), []);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
test('a voice bank points at its own response rules', () => {
  assert.equal(
    voiceRules('soundevents/voscripts/game_sounds_vo_announcer_dlc_axe_killing_spree.vsndevts_c'),
    'scripts/talker/response_rules_announcer_dlc_axe_killing_spree.vrr_c'
  );
});
