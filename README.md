# Candor Psychiatry PLLC (Sacheen Shrestha, MD)

Draft website, not yet approved. Plain HTML and CSS with no build step.

- Booking form (PracticeQ): `booking.js` loads it on `appointment.html`, which every "Set up an Appointment" button opens. Services, prices, hours and card payment are set in PracticeQ, not here. The "Open the booking page" link is the fallback.
- `booking-form.css` is the look of the form itself. PracticeQ loads it from this site through a line pasted in its Widget settings, so keep the name and place.
- Details still needed are wrapped in `<mark>`.
- Search setup: page title, description and practice details (JSON-LD) are in the head of `index.html`; update them with the page text. `sitemap.xml` lists the page, `share.png` is the link preview.
- Keep `robots.txt` open: Google has to read the page to see the `noindex` tag.
- Before launch: remove the `noindex` tag in `index.html` and `appointment.html`, update the date in `sitemap.xml`, then submit the sitemap in Google Search Console.
- `samples/` holds the four designs the client chose from (he picked D, Thread). Delete it before launch.
