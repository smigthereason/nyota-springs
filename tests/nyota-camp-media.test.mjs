import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
const read = p => readFileSync(p,'utf8');
const story = read('src/components/camp/CampStory.tsx');
const css = read('src/components/camp/CampPage.module.css');
const hero = read('src/components/camp/CampHero.tsx');
const films = JSON.parse(read('src/data/hero-films.json'));
const storyFilms = JSON.parse(read('src/data/camp-story-films.json'));
test('land windows have equal columns, matching ratios and no offset',()=>{
  assert.match(css,/\.landPhotography\s*\{[^}]*grid-template-columns: repeat\(2, minmax\(0, 1fr\)\)/s);
  assert.match(css,/\.landPhoto, \.woodlandPhoto\s*\{[^}]*aspect-ratio: 3 \/ 2/s);
  assert.doesNotMatch(css,/\.woodlandPhoto\s*\{[^}]*aspect-ratio: 5 \/ 4/);
  assert.match(css,/\.landDetail \{ padding-bottom: 0; \}/);
});
test('wildlife banner uses HD gallery bytes and the shared window motion profile',()=>{
  const p=JSON.parse(read('src/data/camp-wildlife-gallery.json'));
  assert.equal(p.width,1920); assert.equal(p.height,1280);
  assert.equal(createHash('sha256').update(readFileSync('public'+p.path)).digest('hex'),p.sha256);
  assert.match(story,/wildlife: wildlifeStills\.campWildlife\.path/);
  assert.doesNotMatch(story.match(/<PeekWindow[^>]*image=\{wildlifeImage\}[^>]*\/>/s)[0], /(?:speed|overscan)=/);
  assert.doesNotMatch(story,/media\.wildlife|NEXT_PUBLIC_NYOTA_CAMP_WILDLIFE_IMAGE/);
});
test('river and eagle use original asset slots, with honest missing-photo state',()=>{
  const original=JSON.parse(read('src/data/camp-original-photos.json'));
  for (const name of ['river','eagle']) {
    assert.ok(name in original);
    if(original[name]) { assert.match(original[name],new RegExp(`^/camp-original/${name}\\.(jpg|png|webp)$`)); assert.ok(existsSync('public'+original[name])); }
  }
  assert.match(story,/river: originals\.river/); assert.match(story,/eagle: originals\.eagle/);
  assert.match(story,/<OriginalPhoto className=\{styles\.riverWindow\}/);
  assert.match(story,/<article className=\{styles\.residentFeature\}>\s*<OriginalPhoto className=\{styles\.eagleWindow\}/);
  assert.doesNotMatch(story,/river: media\.river/); assert.match(story,/Original photograph pending restoration/);
});
test('species panel is a borderless semantic list and eagle feature is responsive',()=>{
  assert.match(story,/<ul>\{species\.map/); assert.match(css,/\.speciesPanel ul \{[^}]*flex-wrap: wrap/s);
  assert.doesNotMatch(css,/\.speciesPanel li\s*\{[^}]*border-bottom/s);
  assert.match(css,/\.residentFeature \{ grid-template-columns: minmax\(0, 1fr\); \}/);
});
test('all three camp films use HD landscape sources; inline story films keep landscape frames',()=>{
  assert.match(hero,/heroFilms\.camp/); assert.match(story,/campStoryFilms\.home/); assert.match(story,/campStoryFilms\.plan/);
  for (const film of [films.camp, storyFilms.home, storyFilms.plan]) assert.ok(existsSync('public'+film.video));
  assert.match(css,/\.heroFilmFrame \{[^}]*inset: 0;[^}]*height: 100%;[^}]*aspect-ratio: auto;/s);
  assert.match(css,/\.storyFilmFrame \{[^}]*aspect-ratio: 16 \/ 9/s);
  assert.match(css,/\.sectionVideo video \{ object-fit: contain; \}/);
  assert.match(css,/\.heroMedia video \{ object-fit: cover; object-position: center; \}/);
  assert.match(css,/\(orientation: portrait\)/); assert.match(css,/\.hero :global\(\.hero-booking\) \{ position: relative/);
  assert.doesNotMatch(story,/<video|media\.immersiveVideo|media\.journeyVideo/);
});
test('river and people surfaces use warm earth tones instead of black/green',()=>{
  assert.match(css,/\.riverSection \{[^}]*background: var\(--nyota-earth, #59483b\)/s);
  assert.match(css,/\.peopleSection \{[^}]*background: #695747/s);
});

test('mobile and portrait tablet hero remains immersive with a visible overlay and in-flow enquiry',()=>{
  const responsive = css.split('@media (max-width: 900px), (orientation: portrait) {')[1].split('@media (max-width: 640px)')[0];
  assert.match(responsive,/\.heroFilmFrame \{[^}]*position: absolute; inset: 0; width: 100%; height: 100%; aspect-ratio: auto; transform: none;/);
  assert.match(responsive,/\.heroMedia video \{ object-fit: cover;/);
  assert.match(responsive,/\.heroOverlay \{ display: block; \}/);
  assert.match(responsive,/\.heroFilmFrame > button \{ top: calc\(var\(--utility-height\) \+ var\(--nav-height\) \+ \.75rem\)/);
  assert.match(responsive,/\.heroContent \{[^}]*flex: 1 0 auto; justify-content: center;/);
  assert.match(responsive,/\.hero :global\(\.hero-booking\) \{ position: relative;[^}]*flex: none;/);
  assert.match(responsive,/\.immersiveCopy, \.journeyContent \{ grid-area: 2 \/ 1;/);
  assert.doesNotMatch(responsive,/\.heroFilmFrame \{[^}]*position: relative/);
});
