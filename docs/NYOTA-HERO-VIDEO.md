# Full-screen video heroes

This incremental patch requires the preceding `nyota-springs-holiday-revamp.patch`.

All nine existing pages use a full-viewport minimum height. The homepage, camp and accommodation retain their booking bars. Editorial pages retain their existing copy and calls to action. Videos cover the viewport without stretching (portrait screens will crop the sides). The player starts muted, loops inline, pauses offscreen or when the tab is hidden, respects reduced motion, offers pause/play, and retains its poster if playback fails.

## Install the assets

Extract `nyota-hero-video-assets.zip` at the website repository root (not the gallery repository):

```sh
unzip -n ~/Downloads/nyota-hero-video-assets.zip
```

The zip contains only the required original gallery preview MP4s and poster WebPs, under `public/media-delivery/videos/` and `public/media-posters/`. Do not extract the whole gallery project over the website. The files must be committed/deployed with the new site. The player tries the corresponding live gallery preview URL once if its local video fails; local copies are the primary source. The original `.env` is not changed. Edit `src/data/hero-films.json` to choose another preview; add the corresponding asset to `public`.

## Verification

```sh
node --experimental-strip-types --test tests/nyota-launch.test.mjs tests/nyota-hero-video.test.mjs
npx tsc --noEmit
npm run build
npm run dev
```

Check each of the nine routes in desktop and mobile browsers, including Safari. Confirm the video starts automatically when allowed, the text remains legible, booking controls remain clickable, pause/play works, reduced motion leaves a still image, and the next section starts after the first viewport. Verify the Vercel preview serves the actual MP4 responses (including byte-range requests). No WordPress media is modified by this patch.
