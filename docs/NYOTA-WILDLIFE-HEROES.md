# Wildlife heroes — Phase 3

All nine routes use the same locally hosted, client-supplied wildlife montage. Reusing the identical asset URL avoids nine duplicate video files and allows browser-cache reuse. This change does not alter layout, text, photo windows, rates, or the shared player. The two deferred Camp inline films retain their previous media via `src/data/camp-story-films.json`.

## Provenance
- Source: `NYOTA-CLIP-1.mp4`, supplied in `nyota-wildlife-originals.zip`.
- Original website URL: https://nyotasprings.com/wp-content/uploads/2026/03/NYOTA-CLIP-1.mp4
- Original SHA-256: `5fccc9e7fe5c918bbd57d108ee00f5698ea9e944e3523a1e45208a9ac9092c9a`
- Sampled frames show giraffe, elephants, antelope and zebra; no mabati visible in sampled frames. Confirm the complete clips and viewport crops visually before deployment.
- Desktop: original H.264 stream, 1920x1080, 60fps, 32.117s, 15,961,710 bytes. Remuxed for progressive playback, no additional lossy encode or audio.
- Mobile: H.264, 960x540, 24fps, 32.125s, 4,674,760 bytes; no audio; faststart.
- Poster: 1920x1080 WebP from the first frame of the original.
- The other two supplied walking-safari clips are not used as wildlife heroes. Existing assets are not deleted.

## Acceptance
Run the existing full test suite, typecheck and production build. Inspect all nine pages on desktop and mobile, check that video plays automatically and loops, and check the two Camp story films still load near the viewport. Repeat Lighthouse audits: the full HD original is larger than the earlier 720p previews, so previous performance scores are not guaranteed. Confirm local assets are included in deployment.
