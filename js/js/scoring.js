import { questions } from './questions.js?v=scoring-v2';
import { axes } from './axes.js';

const zero = () => axes.map(() => 0);
export function contribution(answer) {
  const values = zero();
  for (const [axis, points] of answer.weights) values[axis] += points;
  return values;
}

export const bounds = axes.map((_, axis) => questions.reduce((range, question) => {
  const scores = question.answers.map(answer => contribution(answer)[axis]);
  return { min: range.min + Math.min(...scores), max: range.max + Math.max(...scores) };
}, { min: 0, max: 0 }));

// Version 1 shared links retain the normalization of the original scoring key.
const legacyBounds = [
  [-13, 12], [-26, 24], [-19, 28], [-24, 24], [-16, 22],
  [-26, 24], [-22, 46], [-39, 54], [-24, 18], [-7, 13]
].map(([min, max]) => ({ min, max }));
const currentVersion = 2;

export function score(selections) {
  const raw = zero();
  let completed = 0;
  let uncertain = 0;
  for (const question of questions) {
    const answer = question.answers.find(option => option.label === selections[question.id - 1]);
    if (!answer) continue;
    completed++;
    if (answer.uncertain) uncertain++;
    for (const [axis, points] of answer.weights) raw[axis] += points;
  }
  return { raw, completed, uncertain };
}

export function percentages(raw, range) {
  const denominator = raw < 0 ? Math.abs(range.min) : range.max;
  const positive = Math.min(100, Math.max(0, denominator ? 50 + 50 * raw / denominator : 50));
  const tenths = Math.round(positive * 10);
  return { positive, negative: 100 - positive, display: [(tenths / 10).toFixed(1), ((1000 - tenths) / 10).toFixed(1)] };
}

export const intensityBands = [
  [55, 'Balanced'], [65, 'Slight tendency'], [75, 'Moderate tendency'],
  [90, 'Strong tendency'], [100, 'Very strong tendency']
];

export function interpret(raw, version = currentVersion) {
  const ranges = version === 1 ? legacyBounds : bounds;
  return axes.map((axis, i) => {
    const result = percentages(raw[i], ranges[i]);
    const dominant = raw[i] >= 0 ? 0 : 1;
    const strength = Math.max(result.positive, result.negative);
    const intensity = intensityBands.find(([limit]) => strength <= limit)[1];
    return { ...axis, ...result, dominant, strength, intensity };
  });
}

// The fragment contains the format version, ten raw totals and the uncertainty count.
export function encodeResult({ raw, uncertain, version = currentVersion }) {
  return '#r=' + version + '.' + [...raw, uncertain].join('.');
}

export function decodeResult(hash) {
  const format = /^#r=([12])(?:\.-?\d+){11}$/.exec(hash);
  if (!format) return null;
  const version = Number(format[1]);
  const ranges = version === 1 ? legacyBounds : bounds;
  const values = hash.slice(5).split('.').map(Number);
  const uncertain = values.pop();
  if (!Number.isInteger(uncertain) || uncertain < 0 || uncertain > questions.length) return null;
  if (!values.every((value, i) => Number.isSafeInteger(value) && value >= ranges[i].min && value <= ranges[i].max)) return null;
  const result = { raw: values, uncertain, completed: questions.length };
  return version === currentVersion ? result : { ...result, version };
}
