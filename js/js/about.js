import { axes } from './axes.js';

function element(tag, content, className) {
  const node = document.createElement(tag);
  node.textContent = content;
  if (className) node.className = className;
  return node;
}

for (const axis of axes) {
  const section = element('section', '', 'axis-card');
  section.append(element('h2', axis.title), element('p', axis.description));
  const poles = element('div', '', 'pole-grid');
  for (const [name, color, description] of axis.poles) {
    const pole = element('div', '', 'definition');
    pole.style.setProperty('--pole', color);
    pole.append(element('h3', name), element('p', description));
    poles.append(pole);
  }
  section.append(poles);
  document.querySelector('#axes').append(section);
}
