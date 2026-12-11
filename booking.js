'use strict';
/* ==========================================================================
   ARBORÉ DIRECT BOOKING
   Guests fill in their dates and details, then send the request to the host
   from their own WhatsApp or email. Nothing is stored on this site.
   Fill in the host's details here:
     whatsapp: country code and number, digits only, e.g. '919876543210'
     email:    e.g. 'stay@arbore.in'
   ========================================================================== */
const ARBORE_HOST = {
 name: 'Muneeb',
 whatsapp: '',
 email: ''
};

(() => {
 const $ = s => document.querySelector(s);
 const dlg = $('#reservation'), form = $('#reservation-form'), err = $('#booking-error');
 const stepForm = $('#booking-step-form'), stepSend = $('#booking-step-send');
 const fmt = v => { const d = new Date(v + 'T12:00:00'); return Number.isNaN(d.getTime()) ? v : d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }); };
 const showStep = send => { stepForm.hidden = send; stepSend.hidden = !send; };
 const waLink = text => 'https://wa.me/' + ARBORE_HOST.whatsapp.replace(/\D/g, '') + '?text=' + encodeURIComponent(text);

 /* "Contact your host" links go to WhatsApp once a number is set. */
 if (ARBORE_HOST.whatsapp) document.querySelectorAll('[data-contact-host]').forEach(a => { a.href = waLink('Hello ' + ARBORE_HOST.name + ', I have a question about staying at Arboré.'); });

 /* Booking bar → opens the booking panel with the same dates and guests. */
 if ($('#booking-form')) $('#booking-form').addEventListener('submit', e => {
  e.preventDefault(); e.stopImmediatePropagation();
  const opener = document.querySelector('.header-book[data-reserve]');
  opener.click();
  $('#res-guests').value = $('#guests').value;
  ($('#arrival').value ? ($('#departure').value ? $('#res-name') : $('#departure')) : $('#arrival')).focus();
 }, true);
 document.querySelectorAll('[data-reserve]').forEach(a => a.addEventListener('click', () => { showStep(false); err.textContent = ''; if ($('#guests')) $('#res-guests').value = $('#guests').value; }));

 form.addEventListener('submit', e => {
  e.preventDefault();
  const v = id => $(id).value.trim();
  const problem = !v('#arrival') ? ['#arrival', 'Please choose your arrival date.'] : !v('#departure') || v('#departure') <= v('#arrival') ? ['#departure', 'Please choose a departure date after arrival.'] : !v('#res-name') ? ['#res-name', 'Please add your name.'] : v('#res-phone').replace(/\D/g, '').length < 7 ? ['#res-phone', 'Please add a phone or WhatsApp number we can reach you on.'] : v('#res-email') && !$('#res-email').checkValidity() ? ['#res-email', 'That email address doesn’t look right.'] : null;
  if (problem) { err.textContent = problem[1]; $(problem[0]).focus(); return; }
  err.textContent = '';
  const nights = Math.round((Date.parse(v('#departure')) - Date.parse(v('#arrival'))) / 86400000);
  const lines = [
   'Booking request for Arboré, Srinagar',
   '',
   'Arrival: ' + fmt(v('#arrival')),
   'Departure: ' + fmt(v('#departure')) + ' (' + nights + (nights === 1 ? ' night)' : ' nights)'),
   'Guests: ' + v('#res-guests'),
   'Name: ' + v('#res-name'),
   'Phone: ' + v('#res-phone')
  ];
  if (v('#res-email')) lines.push('Email: ' + v('#res-email'));
  if (v('#res-note')) lines.push('', 'Note: ' + v('#res-note'));
  lines.push('', 'Could you confirm availability and the price? Thank you!');
  const text = lines.join('\n');
  $('#booking-summary').textContent = text;
  const wa = $('#send-whatsapp'), mail = $('#send-email'), line = $('#host-contact-line');
  wa.hidden = !ARBORE_HOST.whatsapp; mail.hidden = !ARBORE_HOST.email;
  if (ARBORE_HOST.whatsapp) wa.href = waLink(text);
  if (ARBORE_HOST.email) mail.href = 'mailto:' + ARBORE_HOST.email + '?subject=' + encodeURIComponent('Booking request · ' + fmt(v('#arrival')) + ' – ' + fmt(v('#departure'))) + '&body=' + encodeURIComponent(text);
  const parts = [];
  if (ARBORE_HOST.whatsapp) parts.push('WhatsApp +' + ARBORE_HOST.whatsapp.replace(/\D/g, ''));
  if (ARBORE_HOST.email) parts.push('email ' + ARBORE_HOST.email);
  line.textContent = parts.length ? 'You can also reach ' + ARBORE_HOST.name + ' on ' + parts.join(' or ') + '.' : 'The host’s WhatsApp and email are being added. For now, copy your request and send it to ' + ARBORE_HOST.name + '.';
  showStep(true);
  stepSend.querySelector('h2').scrollIntoView({ block: 'nearest' });
 });
 $('#edit-request').addEventListener('click', () => showStep(false));
 $('#copy-request').addEventListener('click', async e => {
  const b = e.currentTarget;
  try { await navigator.clipboard.writeText($('#booking-summary').textContent); b.textContent = 'Copied'; }
  catch (x) { const r = document.createRange(); r.selectNodeContents($('#booking-summary')); const s = getSelection(); s.removeAllRanges(); s.addRange(r); b.textContent = 'Selected, press copy'; }
  setTimeout(() => { b.textContent = 'Copy request'; }, 2500);
 });
 dlg.addEventListener('close', () => showStep(false));
})();
