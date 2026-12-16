import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
const read = p => readFileSync(p, 'utf8');
const story = read('src/components/camp/CampStory.tsx');
const intro = story.slice(story.indexOf('<section className={styles.introSection}'), story.indexOf('<section className={styles.riverSection}'));
const css = read('src/components/camp/CampPage.module.css');
test('camp introduction presents title and copy before property facts and photography', () => {
  assert.ok(intro.indexOf('id="camp-land-title"') < intro.indexOf('<dl'));
  assert.ok(intro.indexOf('<dl') < intro.indexOf('<figure'));
  for (const value of ['100','Siana','Maasai Mara','Olmeirui River']) assert.ok(intro.includes(value));
  assert.doesNotMatch(intro, /image=\{(?:landImage|riverImage)\}/);
});
test('both replacement gallery photos retain exact HD bytes and shared window effect', () => {
  const gallery = JSON.parse(read('src/data/camp-intro-gallery.json'));
  assert.equal(Object.keys(gallery).length, 2);
  for (const [key, photo] of Object.entries(gallery)) {
    assert.ok(intro.includes(key === 'woodland'
      ? 'image={wildlifeStills.campWoodland.path}'
      : `image={campIntroGallery.${key}.path}`));
    assert.match(photo.galleryUrl, /^https:\/\/gallery\.nyotasprings\.com\/media-delivery\/photos-hd\//);
    assert.equal(createHash('sha256').update(readFileSync('public'+photo.path)).digest('hex'), photo.sha256);
    assert.equal(photo.width,1920); assert.equal(photo.height,1280);
  }
  assert.equal((intro.match(/<PeekWindow/g)||[]).length, 2);
  assert.equal((intro.match(/<figcaption>/g)||[]).length, 2);
});
test('camp introduction uses responsive columns and rounded windows without legacy sidebar rules', () => {
  assert.match(css,/\.landIntro\s*\{[^}]*text-align: center/s);
  assert.match(css,/\.landPhotography\s*\{[^}]*grid-template-columns: repeat\(2, minmax\(0, 1fr\)\)/s);
  assert.match(css,/\.landPhotography \{ grid-template-columns: minmax\(0, 1fr\)/);
  assert.match(css,/\.landPhoto, \.woodlandPhoto\s*\{[^}]*border-radius: var\(--nyota-radius, 12px\)/s);
  assert.doesNotMatch(css,/\.introAside\b|\.introGrid\b|\.introWindows\b/);
});
