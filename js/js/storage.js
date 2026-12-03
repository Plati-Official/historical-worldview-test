import { questions } from './questions.js';

const key = 'historical-worldview-v1:' + new URL('.', location.href).pathname;

export function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (Array.isArray(saved?.answers)) {
      const answers = questions.map((question, i) =>
        question.answers.some(answer => answer.label === saved.answers[i]) ? saved.answers[i] : null);
      const firstMissing = answers.indexOf(null);
      const limit = firstMissing === -1 ? questions.length - 1 : firstMissing;
      const cursor = Number.isInteger(saved.cursor) ? Math.min(limit, Math.max(0, saved.cursor)) : limit;
      return { answers, cursor };
    }
  } catch {
    // Browsers may disable storage or clear saved data.
  }
  return { answers: questions.map(() => null), cursor: 0 };
}

export function saveProgress(progress) {
  try {
    localStorage.setItem(key, JSON.stringify(progress));
    return true;
  } catch {
    return false;
  }
}
