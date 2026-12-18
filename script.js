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

const roomGallery = document.querySelector('#room-gallery');
const roomSlides = roomGallery.querySelector('.room-slides');
const livingPhotos = [...roomSlides.children];
const kitchenViews = ['Die Küchenzeile', 'Im Durchgang', 'An der Arbeitsfläche', 'Blick in den Flur', 'Entlang der Zeile', 'Am Hängeschrank'];
function roomPhoto(src, alt) {
  const figure = document.createElement('figure');
  const image = new Image();
  image.loading = 'lazy';
  image.src = src;
  image.alt = alt;
  figure.append(image);
  return figure;
}
const livingDoor = roomPhoto('/assets/kueche-1.jpg', 'Blick vom Wohnzimmer durch die offene Tür in die Küche');
livingPhotos.push(livingDoor);
const kitchenPhotos = kitchenViews.map((title, index) => roomPhoto(`/assets/kueche-${index + 2}.jpg`, `Küche: ${title}`));
const hallViews = ['Am Bücherregal', 'Kunst im Flur'];
const hallPhotos = ['/assets/flur-1.jpg', '/assets/flur-2.jpg'].map((src, index) => roomPhoto(src, `Flur: ${hallViews[index]}`));
function addDoor(figure, label, destination, arrival, x, y, arrow = '↑') {
  figure.classList.add('door-photo');
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'door-link';
  button.textContent = `${arrow} ${label}`;
  button.style.left = `${x}%`;
  button.style.top = `${y}%`;
  button.addEventListener('click', () => {
    selectRoom(destination, arrival);
    stops[arrival].focus();
  });
  figure.append(button);
}
addDoor(kitchenPhotos[1], 'Zum Wohnzimmer', 'living', 0, 24, 64, '←');
const wcLabel = document.createElement('span');
wcLabel.className = 'wc-label';
wcLabel.textContent = 'WC';
kitchenPhotos[1].append(wcLabel);
kitchenPhotos[1].querySelector('img').alt = 'Blick aus der Küche: Links geht es ins Wohnzimmer, die geschlossene Tür geradeaus führt zum WC.';
addDoor(kitchenPhotos[3], 'Zum Flur', 'hall', 0, 75, 47);
addDoor(kitchenPhotos[4], 'Zum Flur', 'hall', 0, 45, 47);
addDoor(livingDoor, 'Zur Küche', 'kitchen', 0, 53, 50);
let photos, viewNames, stops;
let photoIndex = 0;
const livingViews = ['Vom Eingang', 'An der Sofawand', 'In der Sofaecke', 'Am Fenster', 'An der Kommode', 'Vom Esstisch', 'Blick in die Küche'];
function makeStop(title, index) {
  const stop = document.createElement('button');
  stop.type = 'button';
  stop.title = title;
  stop.setAttribute('aria-label', `Ansicht ${index + 1}: ${stop.title}`);
  stop.addEventListener('click', () => showPhoto(index - photoIndex));
  roomGallery.querySelector('.tour-stops').append(stop);
  return stop;
}
function showPhoto(step) {
  photoIndex = (photoIndex + step + photos.length) % photos.length;
  roomGallery.classList.toggle('portrait-photos', photos !== livingPhotos || photos[photoIndex] === livingDoor);
  roomSlides.style.setProperty('--slide-offset', step < 0 ? '-2%' : '2%');
  photos.forEach((photo, index) => { photo.hidden = index !== photoIndex; });
  stops.forEach((stop, index) => stop.setAttribute('aria-current', String(index === photoIndex)));
  roomGallery.querySelector('.tour-index').textContent = `${String(photoIndex + 1).padStart(2, '0')} / ${String(photos.length).padStart(2, '0')}`;
  roomGallery.querySelector('.tour-view').textContent = viewNames[photoIndex];
}
document.querySelectorAll('.room-zone').forEach(zone => zone.addEventListener('click', openRoom));
function selectRoom(key, arrival = 0) {
  const rooms = {living: ['Wohnzimmer', livingPhotos, livingViews], kitchen: ['Küche', kitchenPhotos, kitchenViews], hall: ['Flur', hallPhotos, hallViews]};
  const [title, nextPhotos, nextViews] = rooms[key];
  photos = nextPhotos;
  viewNames = nextViews;
  roomSlides.replaceChildren(...photos);
  roomGallery.querySelector('.tour-stops').replaceChildren();
  stops = viewNames.map(makeStop);
  roomGallery.querySelector('#room-title').textContent = title;
  photoIndex = arrival;
  showPhoto(0);
}
function openRoom(event) {
  const roomZone = event.currentTarget;
  selectRoom(roomZone.classList.contains('kitchen-zone') ? 'kitchen' : roomZone.dataset.room || 'living');
  const plan = roomZone.parentElement.querySelector('img');
  const start = plan.getBoundingClientRect();
  const room = roomZone.getBoundingClientRect();
  roomGallery.showModal();
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !plan.animate) return;

  const landing = roomSlides.getBoundingClientRect();
  const centerX = room.left + room.width / 2;
  const centerY = room.top + room.height / 2;
  const travelX = landing.left + landing.width / 2 - centerX;
  const travelY = landing.top + landing.height / 2 - centerY;
  const zoom = Math.max(landing.width / room.width, landing.height / room.height) * 1.18;
  const flight = plan.cloneNode(false);
  flight.className = 'room-flight';
  flight.alt = '';
  flight.removeAttribute('loading');
  Object.assign(flight.style, {left: `${start.left}px`, top: `${start.top}px`, width: `${start.width}px`, height: `${start.height}px`, transformOrigin: `${centerX - start.left}px ${centerY - start.top}px`});
  roomGallery.classList.add('flying');
  roomGallery.append(flight);
  const camera = flight.animate([
    {transform: 'none', opacity: 1},
    {transform: `translate(${travelX * .78}px, ${travelY * .78}px) scale(${zoom ** .70})`, opacity: 1, offset: .54},
    {transform: `translate(${travelX}px, ${travelY}px) perspective(1400px) rotateX(12deg) scale(${zoom})`, opacity: 0}
  ], {duration: 1050, easing: 'cubic-bezier(.4,0,.18,1)', fill: 'both'});
  const finishFlight = () => {
    roomGallery.removeEventListener('close', finishFlight);
    camera.cancel();
    flight.remove();
    roomGallery.classList.remove('flying');
  };
  camera.onfinish = finishFlight;
  roomGallery.addEventListener('close', finishFlight, {once: true});
}
roomGallery.querySelectorAll('[data-step]').forEach(button => {
  button.addEventListener('click', () => showPhoto(Number(button.dataset.step)));
});
roomGallery.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    event.preventDefault();
    roomGallery.close();
    return;
  }
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
  event.preventDefault();
  showPhoto(event.key === 'ArrowLeft' ? -1 : 1);
});
let touchStart;
roomSlides.addEventListener('touchstart', event => { touchStart = event.touches.length === 1 ? event.touches[0] : null; }, {passive: true});
roomSlides.addEventListener('touchcancel', () => { touchStart = null; });
roomSlides.addEventListener('touchend', event => {
  if (!touchStart) return;
  const delta = event.changedTouches[0].clientX - touchStart.clientX;
  const vertical = event.changedTouches[0].clientY - touchStart.clientY;
  if (Math.abs(delta) > 45 && Math.abs(delta) > Math.abs(vertical)) showPhoto(delta < 0 ? 1 : -1);
  touchStart = null;
});