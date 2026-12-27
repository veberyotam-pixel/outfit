// Turns the text a screen returns into the live page, changing only what's different.
// That keeps the focus, the scroll position and the animations.

const MARKS = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
export const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (c) => MARKS[c]);

const keyOfNode = (node) => (node.nodeType === 1 ? node.getAttribute('data-key') : null);
const sameKind = (a, b) => a.nodeType === b.nodeType && a.nodeName === b.nodeName && keyOfNode(a) === keyOfNode(b);

function update(from, to) {
  if (from.nodeType !== 1) {
    if (from.nodeValue !== to.nodeValue) from.nodeValue = to.nodeValue;
    return;
  }
  for (const { name } of [...from.attributes]) if (!to.hasAttribute(name)) from.removeAttribute(name);
  for (const { name, value } of [...to.attributes]) if (from.getAttribute(name) !== value) from.setAttribute(name, value);
  if (from.nodeName === 'INPUT' && from.type !== 'file') {
    const value = to.getAttribute('value') ?? '';
    if (from.value !== value) from.value = value;
  }
  updateChildren(from, to);
}

function updateChildren(from, to) {
  const next = [...to.childNodes];
  next.forEach((node, i) => {
    const old = from.childNodes[i];
    if (!old) from.appendChild(node);
    else if (sameKind(old, node)) update(old, node);
    else from.replaceChild(node, old);
  });
  while (from.childNodes.length > next.length) from.lastChild.remove();
}

export function paint(root, html, fresh = false) {
  const page = document.createElement('template');
  page.innerHTML = html;
  if (fresh) root.replaceChildren(page.content);
  else updateChildren(root, page.content);
}
