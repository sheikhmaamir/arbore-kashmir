'use strict';
/* ==========================================================================
   ARBORÉ SPACES: the photo tiles under the booking bar and their "Discover" panels.
   To add a photo to a space, add its file to that space's "photos" list.
   Airbnb photos are named by file only; your own photos by their path, e.g. 'images/summer/my-photo.jpg'.
   ========================================================================== */
const ARBORE_SPACES = {
 bedrooms: {
  kicker: 'FOUR BEDROOMS', title: 'The Bedrooms',
  text: 'Four bedrooms give family and friends a room each to retreat to, with warm wood, soft bedding and thoughtful details throughout.',
  list: ['Bedroom one and two · King beds', 'Bedroom three · Wood-panelled', 'Bedroom four · Carved Kashmiri woodwork', 'Bed linen, extra pillows and blankets', 'Room-darkening blinds'],
  photos: ['5d5d3f73-bf91-4e93-8c36-726e0abf547e.jpg', '40cdb900-2fcb-4581-bb6a-ebd3dc52edf5.jpg', '14c62e7f-212f-44a5-b9b5-98d8ef456325.jpg', 'c7fc6f8b-dad1-4280-8fdd-777086d6eb40.jpg', 'images/summer/wood-panelled-bedroom.jpg', '26b01f77-315c-4551-8404-cc21e85f5d1c.jpg']
 },
 living: {
  kicker: 'GATHER TOGETHER', title: 'Living & Dining',
  text: 'A generous living room under carved timber ceilings, a dining table for long meals, and corners for quiet conversation.',
  list: ['Living room and sitting room', 'Dining table', 'Sound system', 'Heating and air conditioning'],
  photos: ['87269891-4c74-47ff-a2a6-13eb5191f472.jpg', '4df86b34-9956-4681-8b72-492da32dae6d.jpg', 'c4bd390e-2504-4067-b90b-2aed8f647971.jpg', 'b788fd1d-d689-451b-a135-1159dd0097dc.jpg', '21434cb5-6d91-40e6-a034-47163da6793a.jpg', 'images/summer/reading-chair.jpg']
 },
 garden: {
  kicker: 'OUTDOORS', title: 'The Garden',
  text: 'A private lawn shaded by deodars, with garden seating for morning tea, and parking on the premises.',
  winterText: 'In winter the garden turns quiet and white under fresh snow, while the house stays warm and lit inside.',
  list: ['Private garden and lawn', 'Outdoor furniture and dining area', 'Bikes', 'Free parking on the premises'],
  photos: ['images/summer/garden-seating.jpg', '0b3b7475-ce14-4804-9091-6c8c729e382c.jpg', 'images/summer/garden-lawn-shade.jpg', 'images/summer/house-autumn-sun.jpg', 'images/summer/house-summer-lawn.jpg', 'cc821d26-01ec-49bb-ad57-3bd66daf1c78.jpg'],
  winterPhotos: ['images/winter/garden-snow-night.jpg']
 },
 kitchen: {
  kicker: 'YOUR OWN TABLE', title: 'The Kitchen',
  text: 'A fully equipped kitchen for easy breakfasts and family meals, with filter coffee whenever you feel like it. Breakfast is included.',
  list: ['Refrigerator, microwave and electric cooker', 'Filter coffee maker, kettle and toaster', 'Rice cooker and breadmaker', 'Crockery, cutlery and cooking basics'],
  photos: ['9acda512-cb69-4b51-a12c-a3632b8de717.jpg', '4a601144-7e46-41c9-ba98-0e66627f9283.jpg', '38598693-f94d-48ab-926d-0dedfbf4f281.jpg', '55ffe133-accf-42ee-8fc2-2095313d1290.jpg']
 },
 corners: {
  kicker: 'QUIET CORNERS', title: 'Library & Corners',
  text: 'Arched doorways, a carved staircase and a small library with a workspace. Find a book, or a little room just for yourself.',
  list: ['Library and reading material', 'Dedicated workspace and Wi-Fi', 'Traditional Kashmiri hamam'],
  photos: ['4175c7d3-a64c-426f-8b4a-4c0d53ce7ebd.jpg', '8086217f-6212-4b1c-a04f-97e4fa2daec5.jpg', 'images/summer/arched-doorway.jpg', 'images/summer/hall-staircase.jpg', '9385fffa-c13f-45bf-a2af-c73e4ec8838a.jpg', '2f76901f-a64c-40e9-9a63-ddfd02eab265.jpg', 'cd71e6cc-dcc0-4648-9b70-f25b76d071d6.jpg', 'a070036c-70f3-4a58-b9fb-dc7f94a11c95.jpg']
 },
 bathrooms: {
  kicker: 'FIVE BATHROOMS', title: 'The Bathrooms',
  text: 'Bright, modern bathrooms, cleaned daily along with your rooms.',
  list: ['Daily room and bathroom housekeeping', 'Bidet', 'Cleaning products', 'Please confirm hot water with your host, as the listing marks it unavailable'],
  photos: ['687b8a51-d6b3-41d9-a517-e76cd0496052.jpg', 'f1683a7d-03dd-4a72-85fc-3b5fe78da525.jpg', '464064f2-9f82-4a99-ba57-693618aa5aef.jpg', '4cb84217-0f28-4302-928f-3b4a8cb3425f.jpg', '9497211d-4a62-4ae2-aaf2-7907359af473.jpg', '89fcd3a4-1338-4491-bbd8-99e9eb062053.jpg', 'e40c2500-cd4e-4025-a8dc-8cb1c706fdeb.jpg', 'fdc8b624-f80e-4b16-a34f-0c0f97a4166a.jpg', '528b8934-e111-4865-bcaf-d3276beba2ed.jpg']
 },
 setting: {
  kicker: 'NASEEM BAGH, SRINAGAR', title: 'The Setting',
  text: 'Naseem Bagh is about a 5-minute walk away and Dal Lake about 10 minutes on foot. Cabs and food delivery reach the house easily.',
  list: ['Near Naseem Bagh and Dal Lake', 'Exact address shared after booking'],
  photos: ['ea258e84-f363-41b5-99f8-5360bdc1ca1f.jpg', '0b3b7475-ce14-4804-9091-6c8c729e382c.jpg'],
  link: ['#location', 'More about the neighbourhood']
 }
};

(() => {
 const dlg = document.querySelector('#space-dialog'), strip = document.querySelector('#space-strip');
 const caption = file => (photos.find(p => p[0] === file) || [, ''])[1];
 const isWinter = () => document.documentElement.dataset.season === 'winter';
 function open(key) {
  const sp = ARBORE_SPACES[key]; if (!sp) return;
  const list = isWinter() && sp.winterPhotos ? [...sp.winterPhotos, ...sp.photos] : sp.photos;
  document.querySelector('#space-dialog-kicker').textContent = sp.kicker;
  document.querySelector('#space-dialog-title').textContent = sp.title;
  document.querySelector('#space-dialog-text').textContent = isWinter() && sp.winterText ? sp.winterText + ' ' + sp.text : sp.text;
  const ul = document.querySelector('#space-dialog-list'); ul.replaceChildren(...sp.list.map(t => { const li = document.createElement('li'); li.textContent = t; return li; }));
  strip.replaceChildren(...list.map((file, i) => { const f = document.createElement('figure'); const img = document.createElement('img'); img.src = photoSrc(file, 960); img.alt = caption(file) || sp.title; img.loading = i < 2 ? 'eager' : 'lazy'; const c = document.createElement('figcaption'); c.textContent = caption(file); f.append(img, c); return f; }));
  strip.scrollLeft = 0; dlg.showModal();
 }
 document.querySelectorAll('[data-space-open]').forEach(b => b.addEventListener('click', () => { const k = b.dataset.spaceOpen; if (k === 'setting' && false) return; open(k); }));
 const step = dir => { const w = strip.firstElementChild ? strip.firstElementChild.getBoundingClientRect().width + 16 : 300; strip.scrollBy({ left: dir * w, behavior: 'smooth' }); };
 document.querySelector('#strip-prev').addEventListener('click', () => step(-1));
 document.querySelector('#strip-next').addEventListener('click', () => step(1));
 strip.addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); step(e.key === 'ArrowRight' ? 1 : -1); } });
 dlg.querySelectorAll('[data-reserve]').forEach(a => a.addEventListener('click', () => dlg.close(), true));

 /* Tiles with a winter photo swap when the season changes. */
 const swap = () => document.querySelectorAll('.space-tile img[data-winter]').forEach(img => { const want = isWinter() ? img.dataset.winter : img.dataset.summer; if (img.getAttribute('src') !== want) img.src = want; });
 new MutationObserver(swap).observe(document.documentElement, { attributes: true, attributeFilter: ['data-season'] }); swap();
})();
