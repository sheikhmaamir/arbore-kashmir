# Arboré — first cut

Standalone static property website, separate from the ats-radar repository.

## Source

Property facts and photo URLs were read from https://www.airbnb.co.in/rooms/1660566061600047515 on 3 October 2026. On 11 December 2026 all current listing photos (plus one no longer on the listing) were saved into `dist/images/summer/airbnb/` at 1440 px, so the site no longer loads images from Airbnb. The visual identity and promotional copy are a new first-cut interpretation; no ratings, prices, travel distances, availability or guest reviews have been invented.

## Booking

Date selection opens the exact Airbnb property listing with check_in and check_out query parameters. Airbnb handles availability, party composition, final prices, cancellations, reservations and payments. This website does not provide independent checkout, synchronise calendars, collect enquiries or store visitor dates. Host contact links go to Airbnb. The project is owner-private and noindex for review.

## Owner review before public launch

- Capacity differs: listing summary and rules say 8; prose says comfortable for 6. This is disclosed in the FAQ.
- The listing says 4 bedrooms; its photo tour identifies 3 bedrooms. No fourth bedroom photograph has been fabricated.
- Hot water, TV, washing machine, tumble dryer and Essentials are marked unavailable. Confirm/correct the listing and website together.
- Smoke and carbon monoxide alarms are not reported. Exterior cameras are disclosed; first-aid kit and extinguisher are listed.
- Confirm local-resident overnight restriction and the rest of the house rules.
- Confirm brand styling, image reuse permission, and domain before public sharing.
- Independent direct booking would require an agreed payment and availability system; it is not implemented in this first cut.

## Local preview

Run `python3 -m http.server 4177 --bind 127.0.0.1 --directory dist` in this directory. No build or dependency installation is required.

## Checks

- JavaScript syntax checked with Node.
- Internal anchors, unique IDs, one H1 and local asset references checked.
- Browser review at 390 and 1440 pixels: no horizontal page overflow.
- Gallery opens and advances; room selector changes image and copy; amenities modal displays current sourced details.
- Invalid date range is rejected; valid date selection opens the correct Airbnb listing with both dates.

## Motion treatment

Apple-inspired scroll storytelling added on 3 October 2026: staggered opening, parallax hero, progressive text emphasis, section reveals, a three-chapter sticky photographic story, room/gallery crossfades, and restrained hover effects. Native scrolling remains intact. Reduced-motion media preferences disable the effects and display the three story chapters in a static sequence. No animation library or tracker is used. Browser checks exercised chapter selection at mobile and desktop widths and verified no horizontal overflow.

## Hospitality website research — 3 October 2026

Researched live official sites and visually inspected their interfaces. These are relevant premium references, not an assertion of an objective global ranking.

- Aman — https://www.aman.com/ — centered identity, consistently prominent Reserve entry, generous imagery and unequal editorial image columns. Applied an uncluttered brand header and paired, asymmetric room images.
- Le Sirenuse — https://sirenuse.it/en/ — strong serif identity, whitespace, photographic storytelling, persistent Menu/Book navigation. Applied a distinctive Arboré opening, a simple Explore menu and a warmer editorial rhythm.
- Badrutt’s Palace — https://badruttspalace.com/en/summer/ — immersive first screen and prominent Book entry leading to a dedicated reservation interface. Applied a date-selection panel that clearly hands off to Airbnb, without implying synced availability, prices or direct checkout.

Reference brands, text, code and imagery were not copied. Arboré keeps its own sourced photographs and property facts. Existing cinema motion, gallery, details, FAQ, privacy and Airbnb booking remain. Added thumbnail navigation, linked paired photographs, and a live count of selected nights.

The Site sharing configuration was public when reopened for this revision; it is preserved. Search-engine noindex remains while owner fact-checking is pending.

### Editorial redesign verification — 3 October 2026

Manually verified at 1440 × 1000 and 390 × 844: desktop/mobile menu and reservation layout, menu section navigation, bedroom tab and paired photographs, gallery thumbnail selection, Escape dismissal, invalid departure rejection, three-night calculation and Airbnb handoff preserving 10–13 December 2026. No horizontal page overflow or browser warnings/errors were observed. Desktop hero selected the 1920px image source. JavaScript syntax and HTML ID/fragment/local-asset checks passed. These checks do not verify Airbnb availability or complete a reservation.

## Seasons: summer / winter toggle — 11 December 2026

A Summer / Winter switch sits at the top right of the opening image (bottom centre on phones). Choosing a season cross-fades the hero photograph, changes the opening and closing lines, shifts the brand colour from forest green to a cooler winter slate, and adds light snowfall in winter. The choice is remembered on the visitor's device and can be linked directly with `#summer` or `#winter`. With no choice saved, winter shows from November to March and summer the rest of the year. Reduced-motion settings turn off the snowfall and fades.

Files: `dist/seasons.js` (settings and behaviour), `dist/seasons.css` (styles), `dist/images/winter/` (winter photos).

### Adding a photo

1. Copy the photo into `dist/images/winter/` (or `dist/images/summer/`). JPEG, about 1600–2000 px on the long side, keeps the page fast.
2. Open `dist/seasons.js` and add one line to that season's `photos` list:
   `{ src: 'images/winter/your-photo.jpg', caption: 'Winter · What it shows', hero: true },`
3. `hero: true` adds it to the rotating opening image (several hero photos cross-fade every 7 seconds). Leave it out to show the photo only in the gallery. Optional `focus: '70% 45%'` and `mobileFocus` choose which part of the picture stays in view on wide and narrow screens.

New photos are added to the end of the gallery automatically and the photo count updates itself.

The first winter photo (`garden-snow-night.jpg`) was supplied by the owner's friend; it is marked as a Gemini-generated image, so confirm it represents the property before public launch.

## Guest reviews — 11 December 2026

A "Loved by those who've stayed" section sits between the stay story and the setting. It shows the Airbnb Guest favourite badge, 5.0 rating from 7 reviews, the listing's four highlights (Top 10% of homes, near Naseem Bagh and Dal Lake, traditional Kashmiri hamam, warm hospitality) and six shortened guest review excerpts with first name and month, read from the listing on 11 December 2026. Excerpts are trimmed with ellipses but not reworded. Update them when new reviews arrive. Note the listing now says 5 bathrooms; the site still says 4.

## Summer photos — 11 December 2026

The owner's friend sent one garden photo and nine short phone videos. Stills were taken from the videos (720 × 1280) and saved in `dist/images/summer/` with descriptive names, alongside the garden photo. The summer opening image rotates through the Airbnb lawn view of the house, the garden photo and two house stills. The videos were fast hand-held pans, so they are not used as a looping background. The gallery now holds 41 photos: the 32 listing photos (bedrooms one to four included; the "Arboré" logo card is saved but not shown), the friend's summer shots and the winter photo.

## Layout like the reference — 11 December 2026

The page now follows the reference site's flow: opening image with the season switch, a booking bar straight after it (check-in, check-out and guests, then Check availability on Airbnb), a short centred statement, then large photo tiles for each part of the home: The Bedrooms, Living & Dining, The Garden (snow photo in winter), The Kitchen, Library & Corners, The Bathrooms and The Setting. Each tile's Discover opens a panel with that space's photos, a short description and its listed amenities. The season switch also sits in the header on every screen. The old room tabs and the three-chapter scrolling story were removed. To change which photos a space shows, edit the lists at the top of `dist/spaces.js`.

## Direct booking — 11 December 2026

Booking now happens on the site instead of sending guests to Airbnb. The top bar has a single Book button, and there is one season switch, on the opening photo. The booking bar and the Book button open a panel that asks for dates, guests, name, phone, an optional email and a note. "Send booking request" builds a ready-to-send message for the host, with buttons to send it on WhatsApp or by email from the guest's own phone. The site itself stores nothing and takes no payment. The host confirms availability, price and payment by reply, which also avoids double bookings with Airbnb as long as the host checks both calendars.

**Set the host's contact details** at the top of `dist/booking.js` (`whatsapp` as digits with country code, `email`). Until they are filled in, guests see a Copy button instead of the WhatsApp and email buttons. Once the WhatsApp number is set, the "Message Muneeb" and "Contact your host" links also go to WhatsApp instead of Airbnb.
