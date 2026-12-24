import test from 'node:test';
import assert from 'node:assert/strict';
import { catalogFromGame } from '../lib/game-catalog.mjs';
import { personaSlotAccess } from '../lib/personas.mjs';
const rule = (from, limits = '') =>
  `"CanEquipFromSlotType" { "0" { "SlotTypeName" "${from}" ${limits} } }`;
const slots = `"ItemSlots" {
  "0" { "SlotIndex" "0" "SlotName" "weapon" }
  "1" { "SlotIndex" "1" "SlotName" "head" }
  "2" { "SlotIndex" "2" "SlotName" "belt" }
  "3" { "SlotIndex" "3" "SlotName" "weapon_persona_1" ${rule('weapon', '"ItemDefExclusions" "12"')} }
  "4" { "SlotIndex" "4" "SlotName" "head_persona_1" ${rule('head')} }
  "5" { "SlotIndex" "5" "SlotName" "belt_persona_1" ${rule('belt', '"ItemDefInclusions" "0000"')} }
}`;
const heroes = `"DOTAHeroes" { "npc_dota_hero_axe" { "EnglishName" "Axe" "Model" "models/heroes/axe/axe.vmdl" ${slots}
  "Persona" { "1" { "name" "npc_dota_hero_axe_persona1" "Model" "models/heroes/axe_persona/axe_persona.vmdl" } } } }`;
const item = (id, slot, model, extra = '') =>
  `"${id}" { "name" "Part ${id}" "item_slot" "${slot}" "model_player" "${model}" "used_by_heroes" { "npc_dota_hero_axe" "1" } ${extra} }`;
const items = `"items_game" { "items" {
  ${item('1', 'weapon', 'models/heroes/axe/weapon.vmdl', '"baseitem" "1"')}
  ${item('2', 'weapon_persona_1', 'models/heroes/axe_persona/weapon.vmdl', '"baseitem" "1"')}
  ${item('10', 'weapon', 'models/items/axe/red/weapon.vmdl')}
  ${item('11', 'head', 'models/items/axe/red/head.vmdl')}
  ${item('12', 'weapon', 'models/items/axe/blue/weapon.vmdl')}
  ${item('13', 'belt', 'models/items/axe/red/belt.vmdl')}
} "item_sets" { "red" { "name" "Red" "items" { "Part 10" "1" "Part 11" "1" "Part 13" "1" } } } }`;
const catalog = () => catalogFromGame({ heroText: heroes, itemText: items, exists: () => true, effects: [] });
test('an automaton takes the ordinary items its slots let in, and no others', () => {
  const persona = catalog().find(h => h.isPersona),
    ids = persona.items.map(i => i.gameItemId).sort();
  assert.deepEqual(ids, ['10', '11', '2']);
  const weapon = persona.items.find(i => i.gameItemId === '10');
  assert.equal(weapon.slot, 'weapon');
  assert.equal(weapon.gameSlot, 'weapon_persona_1');
  assert.ok(weapon.isPersonaItem);
  assert.equal(persona.defaultSlotModels.weapon, 'models/heroes/axe_persona/weapon.vmdl_c');
  assert.ok(persona.embeddedWearableSlots.includes('head'));
  assert.equal(persona.personaSlotAccess, undefined);
});
test('the ordinary hero keeps its own items', () => {
  const hero = catalog().find(h => !h.isPersona);
  assert.deepEqual(hero.items.map(i => i.gameItemId).sort(), ['1', '10', '11', '12', '13']);
});
test('a set gives the automaton the parts it can wear', () => {
  const list = catalog(),
    parts = hero => hero.sets.map(set => set.items.length);
  assert.deepEqual(parts(list.find(h => !h.isPersona)), [3]);
  assert.deepEqual(parts(list.find(h => h.isPersona)), [2]);
});
test('a persona without the rule borrows nothing', () => {
  assert.deepEqual(personaSlotAccess({ ItemSlots: { 0: { SlotName: 'head_persona_1' } } }, 1), []);
  assert.deepEqual(personaSlotAccess(undefined, 1), []);
});
