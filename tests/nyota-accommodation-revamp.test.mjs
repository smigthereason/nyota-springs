import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
const read = p => readFileSync(p, 'utf8');
const story = read('src/components/accommodation/AccommodationStory.tsx');
const css = read('src/components/accommodation/AccommodationPage.module.css');
const gallery = JSON.parse(read('src/data/accommodation-gallery.json'));
test('all eleven accommodation photographs are local, original HD gallery bytes', () => {
  assert.equal(Object.keys(gallery).length, 11);
  for (const [key, photo] of Object.entries(gallery)) {
    assert.match(photo.galleryUrl, /^https:\/\/gallery\.nyotasprings\.com\/media-delivery\/photos-hd\//);
    assert.ok(Math.min(photo.width, photo.height) >= 1280);
    assert.equal(createHash('sha256').update(readFileSync('public' + photo.path)).digest('hex'), photo.sha256);
    assert.ok(story.includes(`accommodationImages.${key}.path`), key);
  }
});
test('arched window fills the clipped mask, with bounded parallax and no contain fit', () => {
  const detail = [...story.matchAll(/<PeekWindow\b[\s\S]*?\/>/g)]
    .map(([markup]) => markup)
    .find(markup => /className=\{styles\.roomDetailWindow\}/.test(markup));
  assert.ok(detail, 'The arched suite detail window must exist');
  assert.match(detail, /\bqualityAware\b/);
  assert.match(detail, /"--peek-fit": "cover"/);
  assert.doesNotMatch(detail, /(?:speed|overscan)=/);
  assert.doesNotMatch(detail, /contain/);
  assert.match(css, /\.roomDetailWindow \{[^}]*aspect-ratio: 3 \/ 4;[^}]*overflow: hidden;[^}]*--peek-fit: cover/s);
});
test('room links retain the suite selection and stay mode links use catalogue values', () => {
  assert.match(story, /suite=\$\{encodeURIComponent\(room\.title\)\}#enquiry/);
  for (const i of [0,1]) assert.ok(story.includes(`mode=\${encodeURIComponent(stayOptions[${i}])}#enquiry`));
  assert.doesNotMatch(story, /↗/);
  assert.match(story, /href="\/rates-packages"/);
});
test('mobile layouts stack suites with imagery first, compact facts and touch-size buttons', () => {
  assert.match(css, /\.roomReverse \.roomVisuals, \.roomVisuals \{ grid-column: 1; grid-row: 1; \}/);
  assert.match(css, /\.propertyFacts \{ grid-template-columns: repeat\(2, minmax\(0, 1fr\)\); \}/);
  assert.match(css, /\.stayModesGrid, \.inclusionColumns \{ grid-template-columns: minmax\(0, 1fr\); \}/);
  assert.match(css, /min-height: 48px/);
  assert.match(css, /prefers-reduced-motion: reduce/);
});
test('content colour breaks stay warm and the immersive hero is retained', () => {
  assert.match(css, /\.stayModes \{ background: #59483b/);
  assert.match(css, /\.finalCta \{ background: #695747/);
  assert.match(css, /\.hero \{[^}]*min-height: 100svh/s);
  assert.match(css, /\.heroMedia,\s*\.heroOverlay \{\s*position: absolute;\s*inset: 0;/s);
});
