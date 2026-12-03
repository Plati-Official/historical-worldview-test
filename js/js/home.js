import { loadProgress, saveProgress } from './storage.js';
import { questions } from './questions.js';

const count = loadProgress().answers.filter(Boolean).length;
if (count > 0) {
  const link = document.querySelector('#begin');
  link.textContent = count === questions.length ? 'View your results' : 'Resume the Test';
  if (count === questions.length) link.href = 'results.html';
  const actions = document.querySelector('#home-actions');
  const start = document.createElement('a');
  start.href = 'quiz.html';
  start.textContent = count === questions.length ? 'Review your answers' : 'Restart the test';
  if (count < questions.length) {
    start.addEventListener('click', event => {
      event.preventDefault();
      if (confirm('Restart the test and clear your current answers?')) {
        saveProgress({ answers: questions.map(() => null), cursor: 0 });
        location.href = start.href;
      }
    });
  }
  actions.append(start);
}
