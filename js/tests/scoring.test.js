import assert from 'node:assert/strict';
import test from 'node:test';
import { axes } from '../js/axes.js';
import { questions } from '../js/questions.js';
import { bounds, contribution, score, percentages, interpret, encodeResult, decodeResult } from '../js/scoring.js';

function selected(entries) {
  const values = Array(questions.length).fill(null);
  for (const [id, label] of entries) values[id - 1] = label;
  return values;
}

test('the question set preserves all 70 IDs, 246 answers and irregular labels', () => {
  assert.equal(axes.length, 10);
  assert.deepEqual(questions.map(q => q.id), Array.from({ length: 70 }, (_, i) => i + 1));
  assert.equal(questions.flatMap(q => q.answers).length, 246);
  for (const id of [8, 52, 55]) assert.deepEqual(questions[id - 1].answers.map(a => a.label), ['A', 'B', 'C', 'E']);
  for (const q of questions) {
    assert.ok(q.text.trim());
    assert.equal(new Set(q.answers.map(a => a.label)).size, q.answers.length);
    assert.equal(q.answers.filter(a => a.uncertain).length, 1);
    for (const a of q.answers) {
      assert.ok(a.text.trim());
      assert.ok(a.weights.every(([axis, weight]) => Number.isInteger(axis) && !!axes[axis] && Number.isInteger(weight)));
    }
  }
});

test('Questions 1, 5 and 11 reproduce every source choice as signed axis values', () => {
  const examples = [
    [1, 'A', [0,0,0,0,0,0,1,0,-1,0]], [1, 'B', [0,0,0,0,0,0,0,1,1,-1]], [1, 'C', Array(10).fill(0)],
    [5, 'A', [2,1,1,0,0,0,0,0,0,0]], [5, 'B', [-2,-1,-1,0,0,0,0,0,0,0]], [5, 'C', Array(10).fill(0)],
    [11, 'A', [0,0,0,0,0,0,0,-2,0,0]], [11, 'B', [0,0,0,0,0,1,0,2,0,0]],
    [11, 'C', [0,-1,0,0,0,-2,0,-2,0,0]], [11, 'D', Array(10).fill(0)]
  ];
  for (const [id, label, expected] of examples) assert.deepEqual(score(selected([[id, label]])).raw, expected);
});

test('replacing a choice removes all of its previous weights', () => {
  const selections = selected([[1, 'A'], [5, 'A']]);
  assert.equal(score(selections).raw[6], 1);
  selections[0] = 'B';
  assert.deepEqual(score(selections), { raw: [2,1,1,0,0,0,0,1,1,-1], completed: 2, uncertain: 0 });
});

test('revised weights include increases, removals, replacements and opposing contributions', () => {
  assert.deepEqual(score(selected([[6, 'A']])).raw, [-2,-3,0,0,1,0,0,0,0,0]);
  assert.deepEqual(score(selected([[25, 'A']])).raw, [0,1,-1,0,0,0,0,0,0,0]);
  assert.deepEqual(score(selected([[47, 'B']])).raw, [0,0,0,0,0,0,0,0,1,0]);
  assert.deepEqual(score(selected([[52, 'A']])).raw, [0,0,0,0,0,-2,0,-1,0,0]);
});

test('zero-point reasoning and explicit uncertainty are distinct', () => {
  assert.equal(score(selected([[8, 'B']])).uncertain, 0);
  assert.equal(score(selected([[8, 'E'], [12, 'C']])).uncertain, 2);
  const result = score(questions.map(q => q.answers.find(a => a.uncertain).label));
  assert.equal(result.uncertain, 70);
  assert.ok(interpret(result.raw).every(a => a.display.join('/') === '50.0/50.0'));
});

test('every positive and negative bound is achievable with one choice per question', () => {
  for (const [axis, range] of bounds.entries()) {
    for (const direction of [1, -1]) {
      const selections = questions.map(q => q.answers.reduce((best, candidate) =>
        direction * contribution(candidate)[axis] > direction * contribution(best)[axis] ? candidate : best).label);
      const value = score(selections).raw[axis];
      assert.equal(value, direction === 1 ? range.max : range.min);
      assert.equal(percentages(value, range).positive, direction === 1 ? 100 : 0);
    }
    for (let raw = range.min; raw <= range.max; raw++) {
      const result = percentages(raw, range);
      assert.ok(result.positive >= 0 && result.positive <= 100);
      assert.equal(result.positive + result.negative, 100);
      assert.equal(result.display.map(Number).reduce((a,b) => a+b), 100);
    }
  }
  assert.equal(percentages(1, { min: 0, max: 0 }).positive, 50);
});

test('intensity uses the dominant percentage and inclusive upper thresholds', () => {
  assert.deepEqual(interpret(Array(10).fill(0)).map(a => a.intensity), Array(10).fill('Balanced'));
  const axis = interpret(bounds.map(range => range.min))[0];
  assert.equal(axis.dominant, 1);
  assert.equal(axis.intensity, 'Very strong tendency');
});

test('share fragments round-trip aggregate scores and reject malformed values', () => {
  const result = score(questions.map(q => q.answers[0].label));
  const hash = encodeResult(result);
  assert.match(hash, /^#r=2\./);
  assert.deepEqual(decodeResult(hash), result);
  assert.equal(hash.split('.').length, 12);
  for (const invalid of ['', '#r=3.0', hash + '.A', hash.replace(/\.\d+$/, '.99'), '#r=1.999999.0.0.0.0.0.0.0.0.0.0']) {
    assert.equal(decodeResult(invalid), null);
  }
});

test('old shared profiles keep their original bounds and fragment version', () => {
  const hash = '#r=1.12.24.28.24.22.24.46.54.18.13.0';
  const legacy = decodeResult(hash);
  assert.equal(legacy.version, 1);
  assert.equal(encodeResult(legacy), hash);
  assert.ok(interpret(legacy.raw, legacy.version).every(axis => axis.positive === 100));
});
