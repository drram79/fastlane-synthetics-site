# Project notes

## Visitor analytics (task 3.6)

- Decision: yes. Google Analytics 4, using the standard Google tag (gtag.js).
- Measurement ID: stored in `src/config/site.ts` as `GA_MEASUREMENT_ID`.
- The tag is loaded once for every page from `src/layouts/Layout.astro`.
- Clicks to amsoil.com are counted by the stream's Enhanced measurement setting (Outbound clicks), not by site code.
- The Google account that owns the property is the business account created for this site.
