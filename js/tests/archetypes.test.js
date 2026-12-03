import assert from 'node:assert/strict';
import test from 'node:test';
import { matchArchetype } from '../js/archetypes.js';

const profile = percentages => percentages.map(positive => ({ positive }));

test('each archetype matches its defining matrix pattern', () => {
  const examples = [
    ['Cicero',               [70,90,90,50,90,50,70,50,50,90]],
    ['Julius Caesar',        [10,10,30,50,50,50,50,50,70,10]],
    ['Cecil Rhodes',         [30,50,50,90,90,50,50,30,90,50]],
    ['Ibn Khaldun',          [50,70,50,50,50,10,10,90,50,50]],
    ['Rosa Luxemburg',       [50,50,10,10,10,30,70,70,30,50]],
    ['Lee Kuan Yew',         [10,90,50,50,90,50,30,70,30,10]],
    ['Michel de Montaigne',  [50,50,50,50,50,50,50,50,50,50]],
    ['Robert Schuman',       [50,90,90,50,10,50,90,30,50,70]],
    ['Joseph Stalin',        [10,10,30,50,10,30,50,70,90,30]],
    ['Thomas Jefferson',     [90,70,10,50,30,50,90,30,50,70]]
  ];
  for (const [name, values] of examples) assert.equal(matchArchetype(profile(values), 70)?.name, name);
});

test('the midpoint requires substantive responses and all ten axes in range', () => {
  assert.equal(matchArchetype(profile(Array(10).fill(50)), 34), null);
  assert.equal(matchArchetype(profile([35,65,50,50,50,50,50,50,50,50]), 35)?.name, 'Michel de Montaigne');
  assert.notEqual(matchArchetype(profile([34,65,50,50,50,50,50,50,50,50]), 70)?.name, 'Michel de Montaigne');
});

test('Stalin and Jefferson require their differentiating tendencies', () => {
  assert.notEqual(matchArchetype(profile([50,10,30,50,10,30,50,70,90,30]), 70)?.name, 'Joseph Stalin');
  assert.notEqual(matchArchetype(profile([50,70,10,50,30,50,90,30,50,70]), 70)?.name, 'Thomas Jefferson');
});
