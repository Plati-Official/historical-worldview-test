import { questions } from './questions.js';
import { score, interpret, encodeResult, decodeResult } from './scoring.js?v=scoring-v2';
import { loadProgress, newProgress, saveProgress } from './storage.js';
import { resultDescriptions } from './result-descriptions.js?v=axiomatic';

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

function resultColors(axis) {
  return axis.poles.map(([, color], index) => {
    if (axis.intensity === 'Balanced') return color;
    if (index !== axis.dominant) return '#6d6d6d';
    const channels = color.slice(1).match(/../g).map(channel => Number.parseInt(channel, 16));
    const midpoint = (Math.max(...channels) + Math.min(...channels)) / 2;
    const vivid = channels.map(channel => {
      const saturated = (midpoint + (channel - midpoint) * 2.65) * 0.77;
      return Math.round(Math.max(0, Math.min(255, saturated)));
    });
    return 'rgb(' + vivid.join(', ') + ')';
  });
}

if (result?.completed === questions.length) {
  const profile = interpret(result.raw, result.version).map(axis => ({ ...axis, colors: resultColors(axis) }));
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
    axis.poles.forEach(([name], i) => {
      const label = make('div', '', 'bar-label');
      label.style.setProperty('--pole', axis.colors[i]);
      label.append(make('span', name), make('strong', axis.display[i] + '%'));
      labels.append(label);
    });
    const bar = make('div', '', 'bar');
    bar.setAttribute('aria-hidden', 'true');
    axis.colors.forEach((color, i) => {
      const segment = make('span', '');
      segment.style.backgroundColor = color;
      segment.style.width = (i === 0 ? axis.positive : axis.negative) + '%';
      bar.append(segment);
    });
    const descriptions = resultDescriptions[axis.poles[0][0]];
    const outlook = axis.intensity === 'Balanced' ? 'balanced' : ['positive', 'negative'][axis.dominant];
    const interpretation = descriptions[outlook];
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
  saveProgress(newProgress());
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
    ctx.fillStyle = axis.colors[0];
    ctx.fillText(axis.poles[0][0] + '  ' + axis.display[0] + '%', 72, y + 38);
    ctx.textAlign = 'right';
    ctx.fillStyle = axis.colors[1];
    ctx.fillText(axis.display[1] + '%  ' + axis.poles[1][0], 1168, y + 38);
    ctx.textAlign = 'left';
    const split = width * axis.positive / 100;
    ctx.fillStyle = axis.colors[0];
    ctx.fillRect(72, y + 53, split, 21);
    ctx.fillStyle = axis.colors[1];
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
