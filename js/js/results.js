import { questions } from './questions.js';
import { score, interpret, encodeResult, decodeResult } from './scoring.js';
import { loadProgress, saveProgress } from './storage.js';

const status = document.querySelector('#action-status');
const content = document.querySelector('#result-content');
const saved = score(loadProgress().answers);
const shared = location.hash.startsWith('#r=');
const result = shared ? decodeResult(location.hash) : saved;
window.addEventListener('hashchange', () => location.reload());
document.querySelector('.skip').addEventListener('click', event => {
  event.preventDefault();
  document.querySelector('#main').focus();
});
const make = (tag, text, className) => {
  const node = document.createElement(tag);
  node.textContent = text;
  if (className) node.className = className;
  return node;
};

if (result?.completed === questions.length) {
  const profile = interpret(result.raw);
  const strongest = profile.filter(axis => axis.intensity !== 'Balanced')
    .sort((a, b) => b.strength - a.strength).slice(0, 3);
  const summary = strongest.length
    ? (strongest.length === 1 ? 'Your clearest tendency is ' : 'Your clearest tendencies are ') +
      new Intl.ListFormat('en').format(strongest.map(axis =>
      axis.poles[axis.dominant][0] + ' (' + axis.display[axis.dominant] + '%)')) + '.'
    : 'Your responses fall in the balanced range on all ten axes.';
  const counts = result.completed + ' questions completed · ' + result.uncertain + ' explicit uncertainty ' +
    (result.uncertain === 1 ? 'answer' : 'answers');
  document.querySelector('#counts').textContent = counts;
  document.querySelector('#summary').textContent = summary;
  for (const axis of profile) {
    const section = make('section', '', 'axis-card');
    const header = make('div', '', 'axis-heading');
    header.append(make('h2', axis.title), make('span', axis.intensity, 'intensity'));
    const labels = make('div', '', 'bar-labels');
    axis.poles.forEach(([name, color], i) => {
      const label = make('div', '', 'bar-label');
      label.style.setProperty('--pole', color);
      label.append(make('span', name), make('strong', axis.display[i] + '%'));
      labels.append(label);
    });
    const bar = make('div', '', 'bar');
    bar.setAttribute('aria-hidden', 'true');
    axis.poles.forEach(([, color], i) => {
      const segment = make('span', '');
      segment.style.backgroundColor = color;
      segment.style.width = (i === 0 ? axis.positive : axis.negative) + '%';
      bar.append(segment);
    });
    const interpretation = axis.intensity === 'Balanced'
      ? 'Your responses indicate a balanced result on this axis.'
      : (axis.poles[axis.dominant][0] + ' is your dominant pole. This perspective ' +
         axis.poles[axis.dominant][2].replace(/^./, initial => initial.toLowerCase()));
    section.append(header, labels, bar, make('p', axis.description), make('p', interpretation, 'interpretation'));
    document.querySelector('#profile').append(section);
  }
  content.hidden = false;
  const url = new URL(location.href);
  url.hash = encodeResult(result);
  document.querySelector('#share-url').value = url.href;

  async function copy(value, message) {
    try {
      await navigator.clipboard.writeText(value);
      status.textContent = message;
    } catch {
      const field = document.querySelector('#manual-copy');
      field.hidden = false;
      field.value = value;
      field.focus();
      field.select();
      status.textContent = 'Text selected. Use your device’s copy command.';
    }
  }

  document.querySelector('#copy').onclick = () => copy([
    'Historical Worldview Test', counts, summary,
    ...profile.map(axis => axis.poles.map(([name], i) => name + ' ' + axis.display[i] + '%').join(' / '))
  ].join('\n'), 'Results copied.');
  document.querySelector('#share').onclick = () => copy(url.href, 'Share link copied.');
  document.querySelector('#print').onclick = () => window.print();
  document.querySelector('#download').onclick = () => download(profile, counts);
} else {
  document.querySelector('#empty').hidden = false;
  document.querySelector('#empty-message').textContent = shared
    ? 'This results link is incomplete or invalid.' : 'Complete the test to see your historical worldview profile.';
}

document.querySelector('#retake').addEventListener('click', event => {
  if (!confirm('Start a new test and clear any answers saved on this browser?')) {
    event.preventDefault();
    return;
  }
  saveProgress({ answers: questions.map(() => null), cursor: 0 });
});

function download(profile, counts) {
  const canvas = document.createElement('canvas');
  canvas.width = 1240;
  canvas.height = 1510;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#f6f1e7';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = '#bbab8c';
  ctx.lineWidth = 2;
  ctx.strokeRect(26, 26, 1188, 1458);
  ctx.fillStyle = '#222a32';
  ctx.font = '58px Georgia';
  ctx.fillText('Historical Worldview Test', 72, 110);
  ctx.font = '24px system-ui';
  ctx.fillText(counts, 72, 158);
  const width = 1096;
  profile.forEach((axis, i) => {
    const y = 225 + i * 117;
    ctx.fillStyle = '#222a32';
    ctx.font = 'bold 26px Georgia';
    ctx.fillText(axis.title, 72, y);
    ctx.font = '22px system-ui';
    ctx.textAlign = 'left';
    ctx.fillText(axis.poles[0][0] + '  ' + axis.display[0] + '%', 72, y + 38);
    ctx.textAlign = 'right';
    ctx.fillText(axis.display[1] + '%  ' + axis.poles[1][0], 1168, y + 38);
    ctx.textAlign = 'left';
    const split = width * axis.positive / 100;
    ctx.fillStyle = axis.poles[0][1];
    ctx.fillRect(72, y + 53, split, 21);
    ctx.fillStyle = axis.poles[1][1];
    ctx.fillRect(72 + split, y + 53, width - split, 21);
  });
  ctx.fillStyle = '#544d45';
  ctx.font = '22px system-ui';
  ctx.fillText('Percentages summarize selected answers and are descriptive.', 72, 1432);
  canvas.toBlob(blob => {
    if (!blob) {
      status.textContent = 'The PNG could not be created.';
      return;
    }
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'historical-worldview-results.png';
    anchor.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    status.textContent = 'PNG download started.';
  }, 'image/png');
}
