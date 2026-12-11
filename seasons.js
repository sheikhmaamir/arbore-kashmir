'use strict';
/* ==========================================================================
   ARBORÉ SEASONS
   --------------------------------------------------------------------------
   To add a photo:
     1. Put the image file in  dist/images/winter/  (or dist/images/summer/)
     2. Add one line to that season's "photos" list below:
          { src: 'images/winter/my-photo.jpg', caption: 'What it shows', hero: true }
        hero: true   → the photo also rotates in the big opening image
        focus: '70% 45%' (optional) → which part of the photo to keep in view
   That is all. The gallery, photo count and hero slideshow update themselves.
   Photos saved from the Airbnb listing live in images/summer/airbnb/ and can be listed by file name alone.
   ========================================================================== */
const ARBORE_SEASONS = {
 summer: {
  label: 'Summer',
  themeColor: '#233c31',
  text: {
   eyebrow: 'A PRIVATE HOME. A KASHMIRI SOUL.',
   tagline: 'Make yourself <em>at home.</em>',
   cue: 'A SLOWER WAY TO STAY',
   closing: 'Come for the place.<br><em>Stay for the feeling.</em>',
   introKicker: 'NASEEM BAGH · SRINAGAR',
   introTitle: 'Long days on the lawn, <em>tea under the deodars</em>, and Dal Lake a ten-minute walk away.',
   introBody: 'Arboré is a private Kashmiri home with four bedrooms, a garden, a quiet library and a traditional hamam. Come with family or friends and have the whole house to yourselves.'
  },
  photos: [
   { src: '0b3b7475-ce14-4804-9091-6c8c729e382c.jpg', caption: 'Arboré across the lawn', hero: true, focus: 'center 30%', mobileFocus: '45% center' },
   { src: 'images/summer/garden-lawn-shade.jpg', caption: 'Summer · The lawn under the deodars', hero: true, focus: 'center 62%', mobileFocus: '60% center' },
   { src: 'images/summer/house-autumn-sun.jpg', caption: 'Summer · The house from the garden', hero: true, focus: 'center 40%', mobileFocus: 'center' },
   { src: 'images/summer/house-summer-lawn.jpg', caption: 'Summer · Balconies over the lawn', hero: true, focus: 'center 38%', mobileFocus: 'center' },
   { src: 'images/summer/garden-seating.jpg', caption: 'Summer · Tea under the garden umbrella' },
   { src: 'images/summer/arched-doorway.jpg', caption: 'Arched doorways and parquet floors' },
   { src: 'images/summer/hall-staircase.jpg', caption: 'The hall and staircase' },
   { src: 'images/summer/reading-chair.jpg', caption: 'A reading chair by the window' },
   { src: 'images/summer/wood-panelled-bedroom.jpg', caption: 'A wood-panelled bedroom' },
   { src: 'cc821d26-01ec-49bb-ad57-3bd66daf1c78.jpg', caption: 'Arboré and its private garden at dusk' }
  ]
 },
 winter: {
  label: 'Winter',
  themeColor: '#1c3038',
  text: {
   eyebrow: 'SNOW OUTSIDE. WARMTH WITHIN.',
   tagline: 'Come in <em>from the cold.</em>',
   cue: 'A QUIETER SEASON IN KASHMIR',
   closing: 'Snow on the pines.<br><em>Warmth inside.</em>',
   introKicker: 'WINTER IN SRINAGAR',
   introTitle: 'Snow on the deodars, <em>warmth in every room</em>, and a quiet city all to yourselves.',
   introBody: 'Heating throughout, a traditional Kashmiri hamam to warm up in, and breakfast included each morning. Come with family or friends and have the whole house to yourselves.'
  },
  photos: [
   { src: 'images/winter/garden-snow-night.jpg', caption: 'Winter · The garden under fresh snow', hero: true, focus: '72% 46%', mobileFocus: '72% 50%' }
  ]
 }
};

/* Which season shows first when nobody has chosen: winter from November to March. */
const WINTER_MONTHS = [10, 11, 0, 1, 2];

(() => {
 const root = document.documentElement, hero = document.querySelector('.hero');
 const reduce = matchMedia('(prefers-reduced-motion: reduce)'), mobile = matchMedia('(max-width: 760px)');

 /* Gallery: summer Airbnb photos stay first (their positions are used by the rooms section);
    any extra seasonal photos are added after them. */
 const known = new Set(photos.map(p => p[0]));
 const startOf = {};
 for (const [name, season] of Object.entries(ARBORE_SEASONS)) {
  season.photos.forEach(p => {
   if (!known.has(p.src)) { known.add(p.src); photos.push([p.src, p.caption]); }
   if (startOf[name] === undefined) startOf[name] = photos.findIndex(x => x[0] === p.src);
  });
 }
 const total = document.querySelector('.photo-total');
 if (total) total.textContent = photos.length + ' photos';

 /* Hero layers: one image per hero photo, cross-faded. */
 const original = hero.querySelector('.hero-image');
 const layers = {};
 for (const [name, season] of Object.entries(ARBORE_SEASONS)) {
  layers[name] = season.photos.filter(p => p.hero).map((p, i) => {
   let img;
   if (name === 'summer' && i === 0 && original) { img = original; img.removeAttribute('srcset'); img.removeAttribute('sizes'); img.src = photoSrc(p.src, 1920); img.alt = p.caption; }
   else {
    img = document.createElement('img');
    img.className = 'hero-image';
    img.alt = p.caption; img.decoding = 'async'; img.loading = 'lazy';
    img.src = photoSrc(p.src, 1920);
    original.after(img);
   }
   img.classList.add('season-layer', 'season-hidden');
   img.dataset.focus = p.focus || 'center'; img.dataset.mobileFocus = p.mobileFocus || p.focus || 'center';
   return img;
  });
 }
 const placeFocus = () => document.querySelectorAll('.season-layer').forEach(img => img.style.objectPosition = mobile.matches ? img.dataset.mobileFocus : img.dataset.focus);
 placeFocus(); mobile.addEventListener('change', placeFocus);

 /* Snowfall over the winter hero (skipped when reduced motion is on). */
 const canvas = document.createElement('canvas'); canvas.className = 'snowfall'; canvas.setAttribute('aria-hidden', 'true');
 hero.querySelector('.hero-shade').after(canvas);
 const ctx = canvas.getContext('2d'); let flakes = [], snowing = false, frame = 0, visible = true;
 function sizeSnow() { const r = hero.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2); canvas.width = r.width * d; canvas.height = r.height * d; ctx.setTransform(d, 0, 0, d, 0, 0); const n = Math.round(r.width * r.height / 9000); flakes = Array.from({ length: n }, () => ({ x: Math.random() * r.width, y: Math.random() * r.height, r: Math.random() * 2.1 + .5, s: Math.random() * .6 + .35, w: Math.random() * 6.28 })); }
 function tick() { const w = canvas.width / (devicePixelRatio > 1 ? Math.min(devicePixelRatio, 2) : 1), h = canvas.height / (devicePixelRatio > 1 ? Math.min(devicePixelRatio, 2) : 1); ctx.clearRect(0, 0, w, h); ctx.fillStyle = 'rgba(255,255,255,.78)'; ctx.beginPath(); for (const f of flakes) { f.y += f.s; f.w += .012; f.x += Math.sin(f.w) * .35; if (f.y > h + 4) { f.y = -4; f.x = Math.random() * w; } ctx.moveTo(f.x, f.y); ctx.arc(f.x, f.y, f.r, 0, 6.283); } ctx.fill(); frame = snowing && visible ? requestAnimationFrame(tick) : 0; }
 function setSnow(on) { snowing = on && !reduce.matches; canvas.classList.toggle('on', snowing); if (snowing && !frame) { if (!flakes.length) sizeSnow(); frame = requestAnimationFrame(tick); } }
 new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && snowing && !frame) frame = requestAnimationFrame(tick); }).observe(hero);
 addEventListener('resize', () => { if (flakes.length) sizeSnow(); }, { passive: true });

 /* Rotating hero when a season has more than one hero photo. */
 let rotation = 0, rotationTimer = 0;
 function showLayer(name, index) { Object.values(layers).flat().forEach(img => img.classList.add('season-hidden')); const img = layers[name][index]; if (img) { img.loading = 'eager'; img.classList.remove('season-hidden'); } }

 const toggles = [...document.querySelectorAll('.season-toggle')], buttons = [...document.querySelectorAll('.season-toggle [data-season]')];
 const live = document.querySelector('#season-status'), theme = document.querySelector('meta[name="theme-color"]');
 let current = null;
 function setSeason(name, remember) {
  if (!ARBORE_SEASONS[name] || name === current) return;
  const season = ARBORE_SEASONS[name], first = current === null; current = name;
  root.dataset.season = name; theme && theme.setAttribute('content', season.themeColor);
  buttons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.season === name)));
  toggles.forEach(t => t.style.setProperty('--slot', [...t.querySelectorAll('[data-season]')].findIndex(b => b.dataset.season === name)));
  document.querySelectorAll('[data-season-text]').forEach(el => { const html = season.text[el.dataset.seasonText]; if (html === undefined) return; if (first || reduce.matches) el.innerHTML = html; else { el.classList.add('season-swap'); setTimeout(() => { el.innerHTML = html; el.classList.remove('season-swap'); }, 380); } });
  rotation = 0; showLayer(name, 0);
  clearInterval(rotationTimer); if (layers[name].length > 1 && !reduce.matches) rotationTimer = setInterval(() => { rotation = (rotation + 1) % layers[name].length; showLayer(name, rotation); }, 7000);
  setSnow(name === 'winter');
  const g = document.querySelector('.hero .photo-button'); if (g && startOf[name] !== undefined) g.dataset.openGallery = String(startOf[name]);
  if (remember) { try { localStorage.setItem('arbore-season', name); } catch (e) {} history.replaceState(null, '', '#' + name); live.textContent = season.label + ' at Arboré'; }
 }
 buttons.forEach(b => b.addEventListener('click', () => setSeason(b.dataset.season, true)));
 toggles.forEach(toggle => toggle.addEventListener('keydown', e => { if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return; e.preventDefault(); const own = [...toggle.querySelectorAll('[data-season]')], i = own.findIndex(b => b.dataset.season === current), next = own[(i + (e.key === 'ArrowRight' ? 1 : own.length - 1)) % own.length]; next.focus(); setSeason(next.dataset.season, true); }));

 let saved = null; try { saved = localStorage.getItem('arbore-season'); } catch (e) {}
 const fromLink = location.hash.slice(1);
 setSeason(ARBORE_SEASONS[fromLink] ? fromLink : ARBORE_SEASONS[saved] ? saved : WINTER_MONTHS.includes(new Date().getMonth()) ? 'winter' : 'summer', false);
 addEventListener('hashchange', () => { const h = location.hash.slice(1); if (ARBORE_SEASONS[h]) setSeason(h, true); });
 reduce.addEventListener('change', () => setSnow(current === 'winter'));
})();
