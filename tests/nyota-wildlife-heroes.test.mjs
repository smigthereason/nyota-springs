import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';

const read = p => readFileSync(p, 'utf8');
const films = JSON.parse(read('src/data/hero-films.json'));
const storyFilms = JSON.parse(read('src/data/camp-story-films.json'));
const expected = {
  "video": "/media-delivery/videos/nyota-wildlife-preview-v1.mp4",
  "poster": "/media-posters/nyota-wildlife-v1.webp",
  "mobileVideo": "/media-delivery/mobile/nyota-wildlife-hd-preview-v1-mobile.mp4"
};
const digests = {
  "video": "717da2eb0212df38900bc7449ed03cced7dcb133ce21eba7a16cacb05bec5a4c",
  "poster": "12ab06d9a67f8be7bd27ce11d422ffdecbff457d39145f8accaa7142d5ec51f0",
  "mobileVideo": "d6a38c24977f73b9f7e03446c87ef5cce60e5c98c7f29ca2a56e36833c09defc"
};

test('all nine heroes have distinct media while Homepage keeps the verified montage', () => {
  assert.deepEqual(Object.keys(films).sort(), ['home','camp','accommodation','experiences','conservation','rates','journal','gallery','plan'].sort());
  assert.deepEqual(films.home, expected);
  for (const key of ['video', 'poster', 'mobileVideo']) {
    assert.equal(new Set(Object.values(films).map(film => film[key])).size, 9, key);
  }
});

test('Homepage wildlife assets retain verified bytes and MP4/WebP signatures', () => {
  for (const [key, path] of Object.entries(expected)) {
    const bytes = readFileSync('public'+path);
    assert.equal(createHash('sha256').update(bytes).digest('hex'), digests[key], path);
    if (key === 'poster') {
      assert.equal(bytes.subarray(0,4).toString(), 'RIFF');
      assert.equal(bytes.subarray(8,12).toString(), 'WEBP');
    } else assert.equal(bytes.subarray(4,8).toString(), 'ftyp');
  }
});

test('mobile wildlife delivery is substantially smaller than the desktop original', () => {
  assert.ok(statSync('public'+expected.mobileVideo).size < .8 * statSync('public'+expected.video).size);
});

test('Camp inline films keep their prior sources, poster override and deferred activation', () => {
  assert.deepEqual(storyFilms, {
  "home": {
    "video": "/media-delivery/videos/main-area-preview-v1.mp4",
    "poster": "/media-posters/main-area.webp",
    "mobileVideo": "/media-delivery/mobile/main-area-preview-v1-mobile.mp4"
  },
  "plan": {
    "video": "/media-delivery/videos/bridge-preview-v1.mp4",
    "poster": "/media-posters/main-area.webp",
    "mobileVideo": "/media-delivery/mobile/bridge-preview-v1-mobile.mp4"
  }
});
  const source = read('src/components/camp/CampStory.tsx');
  assert.match(source, /import campStoryFilms from "@\/data\/camp-story-films\.json"/);
  assert.match(source, /<HeroVideo film=\{campStoryFilms\.home\} className=\{styles\.sectionVideo\} defer \/>/);
  assert.match(source, /<HeroVideo film=\{\{ \.\.\.campStoryFilms\.plan, poster: "\/camp-gallery\/bridge-poster\.jpg" \}\} className=\{styles\.sectionVideo\} defer \/>/);
});
