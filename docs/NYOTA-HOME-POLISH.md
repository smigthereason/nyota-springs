# Homepage polish (incremental)

Baseline: original archive plus holiday revamp, video heroes, post-hero fixes, local font fix, and travel editorial refinements. Does not modify package dependencies, reservation query handling, existing video files, or rates.

- Dates: actual native required date inputs remain over the visible date text + SVG calendar. Values display DD/MM/YYYY on both desktop and mobile. Native pickers and date validation remain in place.
- Welcome: centered copy, explicit location line, balanced image and stat arrangement; replaces emoji-prone arrow with a line SVG and centered compact CTA.
- Accommodation: warm brown sticky panels, rounded image windows and a refined four-suite layout with facilities and full-width CTAs.
- Gallery: new local HD photos from the approved gallery manifest, unmodified. See src/data/home-gallery.json. Night photo not found in the supplied gallery. A decorative moon/stars illustration is intentionally used instead of a mislabeled daytime photo. To configure a verified night photograph, place it in public/home-gallery/ and set NEXT_PUBLIC_NYOTA_NIGHTS_IMAGE=/home-gallery/your-file.jpg in .env.local. Restart/rebuild. Do not use an unrelated stock photograph.
- Shared finish: 12px corners on rectangular controls, photo windows, cards and CTAs; preserve full-bleed hero videos, logos, intentional architectural arches and circular counters. Shared PeekWindow now uses a lazy image with native decoding while maintaining parallax, reduced motion, and existing object-fit overrides.
- Scroll: ease and slightly damp large desktop wheel steps; small trackpad steps, nested scroll, form controls, zoom, touch and keyboard remain native. Reduced motion disables the extra effect. Mobile uses the window parallax, not synthetic touch scrolling.
- Social: mobile continuous two-group rail with pause, manual swipe while paused, and reduced-motion static scroll. Desktop retains its fan arrangement. These are existing curated Instagram previews, not a live Instagram feed.

## Verification after apply
1. Stop dev server; git apply --check then git apply the patch. It includes two binary JPEGs. No new npm packages.
2. node --experimental-strip-types --test tests/nyota-*.test.mjs
3. rm -rf .next; npx tsc --noEmit && npm run build
4. npm run dev. Test actual iPhone Safari: both empty dates visible, calendar opens, dates display, check-out invalidates after later check-in, and enquiry receives dates. Desktop: test mouse wheel, trackpad, keyboard, anchors, and menu drawer. Test widths 320, 390, 768, 1024 and 1440.
5. Verify all photo windows, room crops, carousel loop and pause/resume, and reduced-motion preference. Confirm no horizontal page overflow. Test all nine routes and custom 404. Confirm selected images with client. Production browser build not run in patch environment (dependencies unavailable).
