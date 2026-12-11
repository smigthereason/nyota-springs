# Nyota Springs – travel editorial refinements

Apply after holiday revamp, full-screen hero, post-hero repairs and local-font patch. No new npm dependencies. All 16 selected photographs are copied byte-for-byte from the approved gallery's HD delivery assets; source/sha256 mapping is in `src/data/gallery-curated.json`. The eight suite assets and two dining/interior assets deliberately override the earlier suite and gallery URLs (including the old environment values). Other media settings remain unchanged. Superior photographs come from the gallery's Twin Room collection, matching the earlier superior mapping; have the client confirm suite/category mapping before public launch. Four-room overview now uses a spacious 2-column editorial layout with text beneath images and a single column on mobile; existing sticky suite stories are retained.

## Original journal photographs
The public journal lists all six entries, but the exact featured-image URLs could not be retrieved in the authoring environment. The gallery archive does not include the original six journal photos. The patch includes a contextual approved-gallery photograph for each story with an honest caption; it does not present those substitutes as the original subjects. Before replacing WordPress, run:

```sh
python3 scripts/import-nyota-journal.py
```

The script checks public WP REST posts/featured media, then Elementor's `<article>` image and title markup. Successful downloads are stored unchanged in `public/journal-original/` and registered in `src/data/journal-wordpress.json`. Original body paragraphs are saved when available from the API and rendered as escaped text in a local expandable article. A nonzero exit means one or more originals remain missing; inspect output and use WordPress Media Library to obtain the originals if necessary. Review each image against the original journal page. Never remove the WordPress source before saving the required media. Commit the generated manifest and images along with the patch. No original WordPress photo is claimed to have been downloaded by this patch.

## Rates
Source: supplied `nyota-springs-rates-2026-2027 (1).pdf`, pp. 1–5. The public page shows all 30 full-board seasonal/occupancy/residency rate cells as published STO (trade) reference rates, six optional activities and published booking terms. Confirm with the client that STO figures are intended for public guests before launch; they are not guaranteed retail rates or booking totals. No package-specific private-retreat rates are in the supplied document. The sheet's conflicting 20 January season boundary, children age bands, drink inclusions and cancellation 48-hour boundary are disclosed; supplement validity is 1 March 2026–3 January 2027. No calculation invents a rate for these cases. Existing email draft flow sends selected suite, season, residency, occupancy, stay mode, activity and dates via the guest's email app; direct delivery is not implemented.

## Verification
Run `node --experimental-strip-types --test tests/nyota-*.test.mjs`, `npx tsc --noEmit`, `npm run build`. Browser QA: all nine routes, suite links, mobile/desktop layout, every seasonal price selector, selected package and email draft, all six journal images, dropdown paddings and hero date labels. Test on a fresh Chrome profile if the existing browser extension hydration warning persists. Dependency audit and remaining WordPress media archive remain separate outstanding work.
