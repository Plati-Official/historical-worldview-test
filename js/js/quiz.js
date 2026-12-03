import { questions } from './questions.js';
import { score, encodeResult } from './scoring.js?v=scoring-v2';
import { loadProgress, newProgress, saveProgress } from './storage.js';

let progress = loadProgress();
const heading = document.querySelector('#question');
const illustration = document.querySelector('#question-image');
const options = document.querySelector('#options');
const previous = document.querySelector('#previous');
const next = document.querySelector('#next');
const status = document.querySelector('#quiz-status');
const meter = document.querySelector('#progress');
const warning = document.querySelector('#storage-warning');

function persist() {
  if (!saveProgress(progress)) warning.hidden = false;
}

function render(focus = true) {
  const question = questions[progress.order[progress.cursor] - 1];
  const selected = progress.answers[question.id - 1];
  const completed = progress.answers.filter(Boolean).length;
  heading.textContent = question.text;
  illustration.src = 'images/questions/' + question.id + '.jpg?v=edge-to-edge';
  illustration.hidden = false;
  status.textContent = 'Question ' + (progress.cursor + 1) + ' of ' + questions.length;
  meter.max = questions.length;
  meter.value = completed;
  document.querySelector('#completed').textContent = completed + ' answered';
  options.replaceChildren(...question.answers.map(answer => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'answer';
    button.setAttribute('aria-pressed', String(answer.label === selected));
    const label = document.createElement('span');
    label.className = 'letter';
    label.textContent = answer.label + '.';
    const wording = document.createElement('span');
    wording.textContent = answer.text;
    button.append(label, wording);
    button.addEventListener('click', () => {
      progress.answers[question.id - 1] = answer.label;
      advance();
    });
    return button;
  }));
  previous.disabled = progress.cursor === 0;
  next.hidden = !selected;
  next.textContent = progress.cursor === questions.length - 1 ? 'See results' : 'Next question';
  if (focus) heading.focus();
}

function advance() {
  if (progress.cursor === questions.length - 1) {
    const result = score(progress.answers);
    if (result.completed === questions.length) {
      persist();
      // A fragment also supports results when browser storage is unavailable.
      location.href = 'results.html' + (warning.hidden ? '' : encodeResult(result));
      return;
    }
    progress.cursor = progress.order.findIndex(id => progress.answers[id - 1] === null);
  } else {
    progress.cursor++;
  }
  persist();
  render();
}

previous.addEventListener('click', () => {
  if (progress.cursor === 0) return;
  progress.cursor--;
  persist();
  render();
});
next.addEventListener('click', advance);
document.querySelector('#restart').addEventListener('click', () => {
  if (!confirm('Restart the test and clear your current answers?')) return;
  progress = newProgress();
  persist();
  render();
});
document.addEventListener('keydown', event => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.repeat) return;
  const question = questions[progress.order[progress.cursor] - 1];
  const index = question.answers.findIndex(answer => answer.label === event.key.toUpperCase());
  if (index >= 0) {
    event.preventDefault();
    options.children[index].click();
  }
});
illustration.addEventListener('error', () => {
  illustration.hidden = true;
});
persist();
render();
