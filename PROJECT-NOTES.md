# Project notes

## Visitor analytics (task 3.6)

- Decision: yes. Google Analytics 4, using the standard Google tag (gtag.js).
- Measurement ID: stored in `src/config/site.ts` as `GA_MEASUREMENT_ID`.
- The tag is loaded once for every page from `src/layouts/Layout.astro`.
- Clicks to amsoil.com are counted by the stream's Enhanced measurement setting (Outbound clicks), not by site code.
- The Google account that owns the property is the business account created for this site.

## Business details (task 4.2)
- Name and service area live in `BUSINESS` in `src/config/site.ts`, shown in the footer and on Contact.
- Decision: no phone number, no public email address, no business hours. Visitors reach the business only through the Contact form.
- Do not add a phone, email or hours to pages or structured data unless the owner supplies them.
