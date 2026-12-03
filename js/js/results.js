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
    if (index !== axis.dominant) return '#bababa';
    const channels = color.slice(1).match(/../g).map(channel => Number.parseInt(channel, 16));
    const midpoint = (Math.max(...channels) + Math.min(...channels)) / 2;
    const vivid = channels.map(channel => {
      const saturated = (midpoint + (channel - midpoint) * 2.65) * 0.77;
      return Math.round(Math.max(0, Math.min(255, saturated)));
    });
    return 'rgb(' + vivid.join(', ') + ')';
  });
}

function resultLabelColor(axis, index) {
  // The light gray bar needs a darker neutral label for contrast.
  return axis.intensity !== 'Balanced' && index !== axis.dominant ? '#666666' : axis.colors[index];
}

const noMatch = {
  name: 'No clear archetype match',
  description: 'Your answers do not show enough alignment with a single historical archetype. The ten axes above describe your outlook in more detail.'
};

function showArchetype(archetype) {
  const section = make('section', '', 'axis-card archetype-card');
  section.setAttribute('aria-labelledby', 'archetype-title');
  const heading = make('h2', 'Closest historical archetype');
  heading.id = 'archetype-title';
  const layout = make('div', '', 'archetype-layout');
  let portrait;
  if (archetype.image) {
    portrait = document.createElement('img');
    portrait.src = archetype.image;
    portrait.alt = 'Portrait of ' + archetype.name;
    portrait.width = 576;
    portrait.height = 576;
    layout.append(portrait);
  }
  const copy = make('div', '');
  copy.append(make('h3', archetype.name));
  if (archetype.title) copy.append(make('p', archetype.title, 'archetype-subtitle'));
  copy.append(make('p', archetype.description));
  layout.append(copy);
  section.append(heading, layout);
  document.querySelector('#profile').after(section);
  return portrait;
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
      label.style.setProperty('--pole', resultLabelColor(axis, i));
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
  const { matchArchetype } = await import('./archetypes.js?v=defining-poles');
  const archetype = matchArchetype(profile, result.completed - result.uncertain) ?? noMatch;
  const portrait = showArchetype(archetype);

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
  document.querySelector('#download').onclick = async () => {
    try {
      if (portrait) await portrait.decode();
      download(profile, counts, archetype, portrait);
    } catch {
      status.textContent = 'The PNG could not be created. Reload the results and try again.';
    }
  };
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

function wrapText(ctx, text, width) {
  const lines = [];
  let line = '';
  for (const word of text.split(/\s+/)) {
    const candidate = line ? line + ' ' + word : word;
    if (line && ctx.measureText(candidate).width > width) {
      lines.push(line);
      line = word;
    } else {
      line = candidate;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function download(profile, counts, archetype, portrait) {
  const canvas = document.createElement('canvas');
  canvas.width = 1240;
  const ctx = canvas.getContext('2d');
  const width = 1096;
  const portraitSize = 315;
  const sectionTop = 1480;
  const textX = portrait ? 72 + portraitSize + 46 : 72;
  const textWidth = 1168 - textX;
  const bodyFont = '22px system-ui';
  ctx.font = bodyFont;
  const description = wrapText(ctx, archetype.description, textWidth);
  const descriptionOffset = archetype.title ? 125 : 91;
  const textHeight = descriptionOffset + description.length * 30;
  const sectionHeight = Math.max(portrait ? portraitSize : 0, textHeight);
  canvas.height = sectionTop + sectionHeight + 60;
  ctx.fillStyle = '#f6f1e7';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = '#bbab8c';
  ctx.lineWidth = 2;
  ctx.strokeRect(26, 26, 1188, canvas.height - 52);
  ctx.fillStyle = '#222a32';
  ctx.font = '58px Georgia';
  ctx.fillText('Historical Worldview Test', 72, 110);
  ctx.font = '24px system-ui';
  ctx.fillText(counts, 72, 158);
  profile.forEach((axis, i) => {
    const y = 225 + i * 117;
    ctx.fillStyle = '#222a32';
    ctx.font = 'bold 26px Georgia';
    ctx.fillText(axis.title, 72, y);
    ctx.font = '22px system-ui';
    ctx.textAlign = 'left';
    ctx.fillStyle = resultLabelColor(axis, 0);
    ctx.fillText(axis.poles[0][0] + '  ' + axis.display[0] + '%', 72, y + 38);
    ctx.textAlign = 'right';
    ctx.fillStyle = resultLabelColor(axis, 1);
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
  if (portrait) ctx.drawImage(portrait, 72, sectionTop + (sectionHeight - portraitSize) / 2, portraitSize, portraitSize);
  const textTop = sectionTop + (sectionHeight - textHeight) / 2;
  ctx.fillStyle = '#544d45';
  ctx.font = '20px system-ui';
  ctx.fillText('Closest historical archetype', textX, textTop + 22);
  ctx.fillStyle = '#222a32';
  ctx.font = 'bold 34px Georgia';
  ctx.fillText(archetype.name, textX, textTop + 60, textWidth);
  if (archetype.title) {
    ctx.font = 'italic 23px Georgia';
    ctx.fillText(archetype.title, textX, textTop + 91, textWidth);
  }
  ctx.font = bodyFont;
  description.forEach((line, index) => ctx.fillText(line, textX, textTop + descriptionOffset + index * 30));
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
