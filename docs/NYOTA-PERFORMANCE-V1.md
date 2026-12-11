# Performance V1

Baseline: Phase 1, animation V3, button opacity/autoplay and mobile opacity updates. The patch preserves original photos, full-size desktop films, hero and content layouts, all button/FAQ/weighted-scroll settings, and the V3 window-motion constants.

- Mobile (viewport <=767 px): seven 960x540 24fps H.264 MP4 derivatives, original 30-second length, no audio track. Original 720p sources remain desktop defaults and playback fallbacks. The hero starts after hydration; inline Camp films get no video element/src until within 300px of the viewport. Once loaded, each film loops; no application pause or video preference.
- Photo windows: responsive hash-keyed WebP variants of 38 local originals (480–native width); source selection accounts for device pixel density and the cover crop. Original bytes are retained, WebP delivery is lossy, and high-resolution originals remain available. Unindexed URLs keep their existing source. Shared frame scheduler only works near the viewport, batching geometry reads before style writes. Centre alignment and overscan stay unchanged. Carousel animation is suspended off-screen and both groups prefetch near the rail.
- Camp contrast: audited small labels and People description use higher-contrast brand colors; section backgrounds unchanged.
- Immutable cache headers apply only to generated versioned assets; bump mobile film filenames when content changes. Footer logo dimensions are explicit.

## Run QA

```sh
node --experimental-strip-types --test tests/nyota-*.test.mjs
python3 tests/test_nyota_camp_import.py
npx tsc --noEmit && npm run build
npm run start
```

Repeat mobile home and the-camp Lighthouse runs three times on the same machine and compare median results. Run audits sequentially, with no dev server, no other browser tabs or CPU-heavy jobs. Run full desktop/mobile audits on the deployed preview as well. Local transfer estimates are not guaranteed Lighthouse scores.

## Optional: index additional exact local photographs

The baseline archive lacks the river/eagle and journal originals imported on the user's Mac. No guessed or substituted photographs were added. To create responsive versions of any exact local imported photos, use a temporary Python environment with Pillow:

```sh
python3 -m venv /tmp/nyota-photo-tools
/tmp/nyota-photo-tools/bin/python -m pip install Pillow
/tmp/nyota-photo-tools/bin/python scripts/generate-nyota-responsive-photos.py
```

Before WordPress cutover, run the existing `node scripts/archive-nyota-media.mjs` and confirm the exact originals have been archived locally; inspect failures individually. This script can download large media files. Then rerun the photo generator. Verify links and image quality, commit newly archived files and manifest, and rebuild. Unarchived remote URLs are intentionally not rewritten; no automatic live-site migration was performed. The generator does not modify originals.
