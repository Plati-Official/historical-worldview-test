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

test('Caesar is excluded when Institutionalism leads, even if his other poles align', () => {
  const values = [10,57.7,30,50,37.9,50,50,50,75,10];
  assert.notEqual(matchArchetype(profile(values), 70)?.name, 'Julius Caesar');
  values[1] = 50;
  assert.notEqual(matchArchetype(profile(values), 70)?.name, 'Julius Caesar');
  values[1] = 30;
  assert.equal(matchArchetype(profile(values), 70)?.name, 'Julius Caesar');
});

test('a directional match requires more than marginal agreement on at least one primary pole', () => {
  assert.equal(matchArchetype(profile([47,47,50,50,50,50,50,50,50,47]), 34), null);
});

test('the four reported profiles distinguish Caesar from Rhodes', () => {
  const examples = [
    ['Julius Caesar', 45, [13.3,9.6,53.2,60.3,85.7,48,26.1,62,70.4,50]],
    ['Robert Schuman', 70, [26.7,55.8,53.2,32.1,31,48,53.3,58.3,36.2,52.9]],
    ['Cecil Rhodes', 70, [69.2,46.2,50,72.4,62.5,34,66.7,51.9,64.8,50]],
    ['Cicero', 62, [53.8,67.3,59.7,55.2,53.6,38,61.1,55.6,55.6,58.8]]
  ];
  for (const [name, substantive, values] of examples) {
    assert.equal(matchArchetype(profile(values), substantive)?.name, name);
  }
});
