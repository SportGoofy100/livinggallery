'use strict';
const gallery = document.querySelector('#works');
const dialog = document.querySelector('#work-dialog');
const content = document.querySelector('#work-content');
const entries = new Map();
let opener;

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}
function picture(work) {
  const image = element('img');
  Object.assign(image, {src: work.image, alt: work.alt, width: work.width, height: work.height, loading: 'lazy'});
  return image;
}
function renderRoute() {
  if (!location.hash.startsWith('#werk-')) {
    if (dialog.open) dialog.close();
    if (opener) { opener.focus({preventScroll: true}); opener = null; }
    return;
  }
  const work = entries.get(location.hash.slice(6));
  const layout = element('article', '', 'detail-layout');
  const body = element('div');
  const title = element('h2', work?.title || 'Werk nicht gefunden');
  title.id = 'detail-title';
  body.append(title);
  if (work) {
    layout.append(picture(work));
    body.prepend(element('p', 'Micaella Cervinscaia', 'kicker'));
    body.append(element('p', 'Material: Mixed Media'));
    if (work.year) body.append(element('p', `Jahr: ${work.year}`));
    if (work.dimensionsCm) {
      const size = work.dimensionsCm.map(value => value.toLocaleString('de-DE')).join(' × ');
      body.append(element('p', `Maße (H × B × T): ${size} cm`));
    }
    body.append(element('p', 'Aktuell ausgestellt in der Living Gallery Morsbach.'));
    if (work.status !== 'Verkauft') {
      const study = work.status === 'Studie';
      const link = element('a', study ? 'Zur Studie nachfragen ↗' : 'Werk anfragen ↗', 'book');
      link.href = 'https://wa.me/4915679004153?text=' + encodeURIComponent(`Hallo Micaella, ich habe eine Frage ${study ? 'zur illustrativen Studie' : 'zum Werk'} „${work.title}“ in der Living Gallery.`);
      body.append(link, element('p', 'Öffnet WhatsApp mit einem Entwurf. Erst dort wird die Nachricht versendet.'));
    }
  }
  const back = element('a', 'Alle Werke ansehen', 'line-link');
  back.href = '#werke';
  body.append(back);
  layout.append(body);
  content.replaceChildren(layout);
  dialog.setAttribute('aria-labelledby', title.id);
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
}
document.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#werk-"]');
  if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  opener = link;
  history.pushState({galleryOverlay:true}, '', link.hash);
  renderRoute();
});
function dismiss(event) {
  event.preventDefault();
  if (history.state?.galleryOverlay) history.back();
  else location.replace('#werke');
}
dialog.querySelector('form').addEventListener('submit', dismiss);
dialog.addEventListener('cancel', dismiss);
window.addEventListener('hashchange', renderRoute);
for (const [id, direction] of [['prev-work', -1], ['next-work', 1]]) {
  document.getElementById(id).addEventListener('click', () => {
    const step = gallery.children[1]?.offsetLeft - gallery.children[0]?.offsetLeft;
    if (step) gallery.scrollBy({left:direction * step, behavior:matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
  });
}
async function loadWorks() {
  try {
    const response = await fetch('/data/works.json');
    if (!response.ok) throw new Error('Katalog nicht verfügbar');
    for (const [i, work] of (await response.json()).entries()) {
      entries.set(work.slug, work);
      const card = element('a', '', 'work-card');
      card.href = '#werk-' + work.slug;
      card.append(picture(work), element('small', `ABB. ${String(i+1).padStart(2, '0')} / Aktuelle Hängung`), element('h3', work.title), element('span', 'Werk ansehen ↗'));
      gallery.append(card);
    }
    renderRoute();
  } catch {
    gallery.textContent = 'Die Werkschau konnte nicht geladen werden. Bitte lade die Seite erneut.';
  }
}
loadWorks();