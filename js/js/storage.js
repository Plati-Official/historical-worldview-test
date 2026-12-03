import { questions } from './questions.js';

const key = 'historical-worldview-v1:' + new URL('.', location.href).pathname;
const questionIds = questions.map(question => question.id);

export function newProgress() {
  const order = [...questionIds];
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return { order, answers: questions.map(() => null), cursor: 0 };
}

function isQuestionOrder(order) {
  return Array.isArray(order) && order.length === questionIds.length &&
    new Set(order).size === questionIds.length && order.every(id => questionIds.includes(id));
}

export function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (Array.isArray(saved?.answers)) {
      const answers = questions.map((question, i) =>
        question.answers.some(answer => answer.label === saved.answers[i]) ? saved.answers[i] : null);
      // Older attempts used source order. Keep their place and answers.
      const validOrder = isQuestionOrder(saved.order);
      if (!validOrder && !answers.some(Boolean)) return newProgress();
      const order = validOrder ? saved.order : [...questionIds];
      const firstMissing = order.findIndex(id => answers[id - 1] === null);
      const limit = firstMissing === -1 ? questions.length - 1 : firstMissing;
      const cursor = Number.isInteger(saved.cursor) ? Math.min(limit, Math.max(0, saved.cursor)) : limit;
      return { order, answers, cursor };
    }
  } catch {
    // Browsers may disable storage or clear saved data.
  }
  return newProgress();
}

export function saveProgress(progress) {
  try {
    localStorage.setItem(key, JSON.stringify(progress));
    return true;
  } catch {
    return false;
  }
}
