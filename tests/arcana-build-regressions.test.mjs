import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { preferEquippedArcanaParticles } from '../lib/arcana-particle-priority.mjs';
import { particleOverridePlan, withoutAbsentEffects } from '../lib/native-overrides.mjs';
import { resolveIndexedSoundEvents } from '../lib/sound-overrides.mjs';
import { publicArcanaChoice, completePublicArcanas } from '../lib/public-arcanas.mjs';
const make = (id, slot, source, hero = 'faceless_void') => ({
  hero: { id: hero },
  item: {
    id,
    slot,
    nativeOverrides: {
      entries: [{ type: 'particle', target: 'particles/ability.vpcf_c', source }],
      particles: [],
      particleReplacements: {}
    }
  }
});
test('explicit Immortal replaces only the overlapping arcana ability and preserves caller data for Drow/Void/PA/Spectre', () => {
  for (const hero of ['drow_ranger', 'faceless_void', 'phantom_assassin', 'spectre']) {
    const rows = [
        make(
          hero === 'drow_ranger' ? 'drow-arcana:hero_base' : 'arcana:' + hero + ':body',
          'hero_base',
          'particles/arcana.vpcf_c',
          hero
        ),
        make('game-immortal', 'arms', 'particles/immortal.vpcf_c', hero)
      ],
      before = JSON.stringify(rows),
      fixed = preferEquippedArcanaParticles(rows);
    assert.equal(particleOverridePlan(fixed).get('particles/ability.vpcf_c').source, 'particles/immortal.vpcf_c');
    assert.equal(JSON.stringify(rows), before);
    assert.equal(
      fixed[0].item.nativeOverrides.particleReplacements['particles/arcana.vpcf_c'],
      'particles/immortal.vpcf_c'
    );
  }
});
test('two explicit items of one hero share one effect file: the main weapon supplies it and the loss is reported', () => {
  const head = make('game-a', 'head', 'particles/a.vpcf_c'),
    weapon = make('game-b', 'weapon', 'particles/b.vpcf_c');
  for (const rows of [
    [head, weapon],
    [weapon, head]
  ]) {
    const shared = [],
      plan = particleOverridePlan(preferEquippedArcanaParticles(rows), (winner, loser) =>
        shared.push([winner.item.id, loser.item.id])
      );
    assert.equal(plan.get('particles/ability.vpcf_c').source, 'particles/b.vpcf_c');
    assert.deepEqual(shared, [['game-b', 'game-a']]);
  }
});
test('items of different heroes that claim one effect leave it stock and are named', () => {
  const rows = [
    make('game-a', 'head', 'particles/a.vpcf_c', 'axe'),
    make('game-b', 'weapon', 'particles/b.vpcf_c', 'lina'),
    make('game-c', 'weapon', 'particles/c.vpcf_c', 'zuus')
  ];
  for (const order of [rows, [...rows].reverse()]) {
    const stock = new Map(),
      plan = particleOverridePlan(order, undefined, (target, claimed) =>
        stock.set(
          target,
          claimed.map(c => c.item.id)
        )
      );
    assert.equal(plan.has('particles/ability.vpcf_c'), false);
    assert.deepEqual([...stock.get('particles/ability.vpcf_c')].sort(), ['game-a', 'game-b', 'game-c']);
  }
});
test('sound index resolves case differences, skips absent old targets with a warning, but never accepts a missing replacement', () => {
  const index = [{ name: 'sounds.vsndevts_c', events: ['Hero_Razor.Attack', 'Hero_Razor.ArcAttack'] }],
    a = resolveIndexedSoundEvents(
      [
        { target: 'hero_razor.attack', source: 'hero_razor.arcattack' },
        { target: 'Hero_Razor.Obsolete', source: 'Missing' }
      ],
      index
    );
  assert.equal(a.events[0].target, 'Hero_Razor.Attack');
  assert.equal(a.events[0].source, 'Hero_Razor.ArcAttack');
  assert.equal(a.warnings.length, 1);
  assert.throws(
    () => resolveIndexedSoundEvents([{ target: 'Hero_Razor.Attack', source: 'Missing' }], index),
    /Missing/
  );
});
test('Juggernaut arcana preserves an independently selected healing ward', () => {
  const items = JSON.parse(fs.readFileSync(new URL('./fixtures/new-arcana-economy.json', import.meta.url))),
    hero = {
      id: 'juggernaut',
      model: 'models/base.vmdl_c',
      defaultSlotModels: { head: 'models/head.vmdl_c' },
      items: []
    },
    b = { catalog: { heroes: [hero] }, expandedArcanaEconomy: { items }, store: { has: () => true } },
    ward = { hero, item: { id: 'game-ward', slot: 'summon', setEntity: true }, effects: [] },
    arc = publicArcanaChoice(b, { heroId: hero.id, arcana: { style: 0 } }),
    result = completePublicArcanas(b, [arc, ward]);
  assert.equal(result.filter(r => r.item.setEntity).length, 1);
  assert.ok(result.includes(ward));
});
test('selected Immortal icons take precedence over a Drow arcana default without changing unrelated entries', () => {
  const rows = [make('drow-arcana:hero_base', 'hero_base', 'arcana'), make('game-back', 'back', 'immortal')];
  for (const row of rows) row.item.nativeOverrides.entries[0].type = 'ability_icon';
  const result = preferEquippedArcanaParticles(rows);
  assert.equal(result[0].item.nativeOverrides.entries[0].source, 'immortal');
  assert.deepEqual(result[0].item.nativeOverrides.particleReplacements, {});
});
test('selected Healing Ward icon takes priority over Juggernaut arcana without overriding unit particle ownership', () => {
  const target = 'panorama/images/spellicons/juggernaut_healing_ward_png.vtex_c';
  const arc = make('arcana:juggernaut:body', 'hero_base', 'particles/arc.vpcf_c', 'juggernaut');
  arc.item.nativeOverrides.entries.push(
    { type: 'ability_icon', target, source: 'panorama/images/spellicons/juggernaut_healing_ward_alt_png.vtex_c' },
    { type: 'ability_icon', target: 'other_icon', source: 'arc_other' }
  );
  const ward = make('game-18369', 'summon', 'particles/ward.vpcf_c', 'juggernaut');
  ward.item.setEntity = true;
  ward.item.nativeOverrides.entries.push({
    type: 'ability_icon',
    target,
    source: 'panorama/images/spellicons/juggernaut_fall20_healingward_png.vtex_c'
  });
  const before = JSON.stringify([arc, ward]);
  for (const choices of [
    [arc, ward],
    [ward, arc]
  ]) {
    const fixed = preferEquippedArcanaParticles(choices),
      body = fixed.find(c => c.item.slot === 'hero_base');
    assert.deepEqual(
      body.item.nativeOverrides.entries.find(e => e.target === target),
      ward.item.nativeOverrides.entries[1]
    );
    assert.equal(body.item.nativeOverrides.entries.find(e => e.target === 'other_icon').source, 'arc_other');
    assert.equal(particleOverridePlan(fixed).get('particles/ability.vpcf_c').source, 'particles/arc.vpcf_c');
  }
  assert.equal(JSON.stringify([arc, ward]), before);
});
test('an effect the game names but no longer has is left out, everything else stays', () => {
  const here = 'particles/here.vpcf_c',
    store = { has: name => name === here },
    native = {
      entries: [
        { type: 'particle', target: 'particles/a.vpcf_c', source: here },
        { type: 'particle', target: 'particles/b.vpcf_c', source: 'particles/gone.vpcf_c' },
        { type: 'model', target: 'models/a.vmdl_c', source: 'models/gone.vmdl_c' }
      ],
      particles: [here, 'particles/gone.vpcf', 'harlord/particles/own.vpcf_c'],
      particleReplacements: { 'particles/a.vpcf': here, 'particles/b.vpcf': 'particles/gone.vpcf_c' }
    },
    before = JSON.stringify(native),
    { native: next, absent } = withoutAbsentEffects(store, { id: 'game-1' }, native);
  assert.deepEqual(absent, ['particles/gone.vpcf_c']);
  assert.deepEqual(
    next.entries.map(e => e.source),
    [here, 'models/gone.vmdl_c']
  );
  assert.deepEqual(next.particles, [here, 'harlord/particles/own.vpcf_c']);
  assert.deepEqual(next.particleReplacements, { 'particles/a.vpcf': here });
  assert.equal(JSON.stringify(native), before);
  assert.equal(withoutAbsentEffects({ has: () => true }, { id: 'game-1' }, native).native, native);
  assert.equal(withoutAbsentEffects(store, { id: 'arcana:axe:body' }, native).native, native);
  const empty = { ...native, entries: [], particles: ['particles/error/null.vpcf_c'], particleReplacements: {} };
  assert.equal(withoutAbsentEffects(store, { id: 'game-1' }, empty).native, empty);
});
