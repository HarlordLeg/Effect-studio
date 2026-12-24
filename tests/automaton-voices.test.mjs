import test from 'node:test';
import assert from 'node:assert/strict';
import { personaVoiceDefinition } from '../lib/persona-voices.mjs';
const voice = (hero, criteria, exists = () => true) =>
  personaVoiceDefinition({ id: hero }, { VoiceFile: 'soundevents/voscripts/game_sounds_vo_' + hero + '.vsndevts' }, [], {
    criteria,
    exists
  });
test('an automaton speaks in its own voice', () => {
  assert.deepEqual(voice('life_stealer', ['automaton_lifestealer']), {
    file: 'soundevents/voscripts/game_sounds_vo_life_stealer.vsndevts_c',
    profiles: [{ basePrefix: 'life_stealer_lifest_', personaPrefix: 'life_stealer_auto_lifest_' }],
    events: {}
  });
});
test('without the files of that voice, or without being an automaton, the hero keeps its voice', () => {
  const asked = [];
  assert.equal(
    voice('axe', ['automaton_axe'], name => (asked.push(name), false)),
    null
  );
  assert.deepEqual(asked, ['sounds/vo/axe/auto_axe_spawn_01.vsnd_c']);
  assert.equal(voice('axe', ['jungle_axe']), null);
  assert.equal(voice('mirana', ['mir_nfx_per']).profiles[0].personaPrefix, 'mirana_mira_per_');
});
