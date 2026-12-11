# Nyota Springs revamp — launch handover (10 December 2026)

## Source audit and implementation

The nine public navigation pages on the original website were reviewed. This patch completes the six missing routes and preserves the existing Home, Camp and Accommodation components, typography, imagery, parallax and booking bar. New copy is an editorial adaptation of the public facts, not a verbatim scrape.

| Source | Revamp coverage |
| --- | --- |
| https://nyotasprings.com/ | Existing hero and accommodation stack; experiences, conservation and enquiry CTAs |
| https://nyotasprings.com/the-camp/ | Existing land, river, wildlife, dining, community and travel sections; restaurant capacity |
| https://nyotasprings.com/accommodation/ | Existing four room categories, stay modes, inclusions, access and room-specific enquiries; categories reconciled with the rate sheet |
| https://nyotasprings.com/experiences/ | Game drives, bush breakfasts, guided walks, village visits, balloon, conservation, sandbanks, archery, nature trail, lounge, sundowners, Nyota Nights |
| https://nyotasprings.com/conservation/ | Siana Springs, community initiatives, wildlife corridor, river, honey |
| https://nyotasprings.com/rates-packages/ | Stay options, seasonal rates PDF, check-in/out, children, accessibility, transfers, cancellation, private hire |
| https://nyotasprings.com/journal/ | Six published story topics; the original links returned to the journal page, not separate full articles. No fictional guide accounts added. |
| https://nyotasprings.com/gallery/ and https://gallery.nyotasprings.com/ | Curated preview, full gallery link; existing separate gallery lists 536 photographs and 11 films. No duplicate gallery implementation. |
| https://nyotasprings.com/plan-your-stay/ | Enquiry, travel, eight FAQ topics, trade and press, contact |
| https://nyotasprings.com/wp-content/uploads/2026/09/nyota-springs-rates-2026-2027.pdf | Four suite categories, room capacities, full board and extra charges; official document linked rather than duplicated. |

## Client confirmation required before launch

- The site says eight tents and two suite types; its own 2026/2027 rate sheet says ten suites and four categories. This patch keeps the four categories already in Build 01 and removes the numeric suite inventory claim, pending confirmation.
- The rate supplement and factsheet disagree on child-age brackets and drink inclusions; peak and shoulder seasons overlap on 20 January. The supplement is dated through 3 January 2027, even though the PDF title is 2026/2027. Keep published rate PDF accessible and obtain an approved replacement/confirmation. The new page does not calculate charges or promise availability. Do not treat the PDF as an approved new price list without checking with reservations.
- The WordPress press address is a temporary cPanel hostname. Use the publicly listed reservations@nyotasprings.com until the client provides the approved trade/press inbox.
- Confirm every suite photograph is assigned to the correct suite; public gallery category names do not establish the four official suite-category mapping. Existing client-supplied image choices remain in place. Gallery examples use two inspected HD assets; other URLs are supplied by the client but not independently fetched in this environment.
- The enquiry form creates an email draft and offers explicit email-app/copy actions. There is no booking engine, server mail delivery, availability inventory or payment integration in the provided archive. Nothing is represented as sent or booked. For production direct submission, connect an approved form endpoint or server mail provider, configure spam protection and test delivery. If the client requires no-email-app submission, treat that as a release blocker.

## Media cutover (critical)

The original WordPress media URLs use the same hostname as the new Next.js site. If DNS changes and the paths disappear, photographs, videos and rates PDF will fail. Preserve WordPress uploads through a stable media origin or copy the files while WordPress is live. The patch includes `scripts/archive-nyota-media.mjs`, which copies referenced WordPress assets byte-for-byte into `public/wp-content/uploads/...`, retaining their existing URL paths. It does not resize or recompress. It scans source, the public media template and local public environment settings; include any separate Vercel media values locally or migrate those independently. Downloaded files are not included in this patch. It does not copy the external gallery's HD images: they stay on the separate gallery host. Check size limits for large videos, and use an external media origin if needed.

```sh
node scripts/archive-nyota-media.mjs --check
node scripts/archive-nyota-media.mjs
```

Review any failures; verify the PDF, videos and every image before cutover. Review file sizes (`du -sh public/wp-content/uploads`) and choose storage appropriate to the deployment. Ensure the archived files are deployed, not just on your Mac. Existing files are skipped: verify their integrity if reusing a previous archive. A stable media host is preferable if uploads are very large. Keep the WordPress backup and avoid breaking any gallery origin dependencies. To verify the static files from the preview, temporarily use same-path `/wp-content/uploads/...` values for public media settings. The supplied `docs/nyota-media.env.example` is a deduplicated reference, not a replacement for your existing `.env`. Next.js public env values are build-time; update deployment settings before rebuilding.

## Local verification and rollout

```sh
npm ci
node --experimental-strip-types --test tests/nyota-launch.test.mjs
npx tsc --noEmit
npm run build
npm run dev
```

The project uses Next.js 16.2.1 in the uploaded package. No dependency upgrades were included; review current advisories and patch versions before production. The execution environment lacked a dependency cache and external network access, so the full Next build/browser tests were not run. Syntax and standalone regression checks are not a substitute for a successful build or visual review.

Smoke test on desktop, mobile Safari and Android Chrome:

1. Visit all nine routes from header, drawer and footer; test hashes and browser back/forward; check no layout overflow and no broken images.
2. Verify the home sticky accommodation stack, existing peek windows, camp films and responsive menu, including keyboard navigation and reduced motion.
3. Choose valid dates on the home booking bar, verify dates and guest counts reach `/plan-your-stay#enquiry`, then test a suite-specific enquiry. Reject invalid or same-day check-out and past dates. Confirm the explicit draft, copy and email-app workflow reaches the correct mailbox using a real test message.
4. Open the published PDF and dedicated gallery; inspect images at their original resolution, not stretched thumbnails. Verify all assets still work with the WordPress host unavailable or after planned DNS cutover.
5. Verify SEO title/description, social preview and sitemap; test a missing route. Run production preview with the intended domain and approved media settings.
6. Obtain stakeholder approval of the rates, room inventory, inclusions and booking workflow. Only then deploy and switch domain. Retain rollback access to the original WordPress deployment.
