import test from 'node:test';
import assert from 'node:assert/strict';
import { particleOverridePlan } from '../lib/native-overrides.mjs';
const target = 'particles/items_fx/basher.vpcf_c',
  source = 'particles/econ/items/antimage/antimage_weapon_basher_ti5/am_basher.vpcf_c',
  colored = 'harlord/recolor/f91b2b5de750c9ba86c28439/' + source;
const choice = (path, hero = 'antimage') => ({
  hero: { id: hero },
  item: { nativeOverrides: { entries: [{ type: 'particle', target, source: path }] } }
});
test('a recolored shared Basher proc beats its exact original in either hand order', () => {
  const rows = [choice(source), choice(colored)],
    before = JSON.stringify(rows);
  for (const order of [rows, [...rows].reverse()])
    assert.equal(particleOverridePlan(order).get(target).source, colored);
  assert.equal(JSON.stringify(rows), before);
});
test('distinct proc colors and unrelated effects of one hero remain explicit conflicts', () => {
  for (const pair of [
    [choice(colored), choice(colored.replace('f91b2b5de750c9ba86c28439', 'aaaaaaaaaaaaaaaaaaaaaaaa'))],
    [choice(colored), choice('particles/another.vpcf_c')]
  ])
    assert.throws(() => particleOverridePlan(pair), /Конфликт замен/);
  assert.equal(particleOverridePlan([choice(colored), choice(source, 'other')]).has(target), false);
});
test('a gold and a plain Basher build together: the main hand supplies the shared proc', () => {
  const gold = source.replace('am_basher', 'am_basher_gold');
  const hand = (path, slot) => ({ ...choice(path), item: { ...choice(path).item, slot } });
  for (const [main, off] of [
    [gold, source],
    [source, gold]
  ]) {
    const rows = [hand(main, 'weapon'), hand(off, 'offhand_weapon')];
    for (const order of [rows, [...rows].reverse()]) assert.equal(particleOverridePlan(order).get(target).source, main);
  }
});
