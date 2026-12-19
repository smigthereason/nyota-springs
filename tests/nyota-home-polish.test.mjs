import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
const read = p => readFileSync(p,'utf8');
const home = name => read(`src/components/home/${name}.tsx`);
const css = read('src/app/globals.css');
test('native date inputs retain required/min/change handling and always-visible date text and calendar',()=>{
  const panel=home('BookingPanel');
  assert.match(panel,/value\.split\("-"\)\.reverse\(\)\.join\("\/"\) : "dd\/mm\/yyyy"/);
  assert.match(panel,/type="date" min=\{min\} value=\{value\}.*required/);
  assert.match(panel,/hero-booking__calendar/);assert.match(panel,/validStay\(checkIn, checkOut, today\)/);
  assert.match(css,/\.hero-booking__date-shell:focus-within/);
});
test('welcome has separate location, centered intro and arrow-free CTA',()=>{
  assert.match(home('AboutSection'),/Springs<span className="about-metroluxe__location">Maasai Mara/);
  assert.doesNotMatch(home('AboutSection'),/↗/);
  assert.match(css,/\.about-metroluxe__intro \{ display:block; text-align:center/);
  assert.match(css,/\.about-metroluxe__more-wrap \{ grid-column:1 \/ -1; grid-row:2; justify-content:center/);
});
test('suite cards use shared photo windows and warm earth surfaces',()=>{
  const suite=home('AccommodationShowcase');assert.match(suite,/className="stay-stack__window"/);assert.match(suite,/className="stay-collection__window"/);
  assert.match(css,/--nyota-radius:12px/);assert.match(css,/\.stay-stack__card \{ background:var\(--nyota-earth\)/);
});
test('daytime gallery photos preserve exact hashes; night uses genuine configured photo or illustration',()=>{
  const gallery=JSON.parse(read('src/data/home-gallery.json'));
  for(const photo of Object.values(gallery)) { assert.match(photo.galleryUrl,/^https:\/\/gallery\.nyotasprings\.com\//); assert.equal(createHash('sha256').update(readFileSync('public'+photo.path)).digest('hex'),photo.sha256); }
  assert.match(home('DiscoverSections'),/image:homeGallery\.guidedWalk\.path/);assert.doesNotMatch(home('DiscoverSections'),/image:media\.land/);assert.match(home('DiscoverSections'),/\/experience-gallery\/nyota-nights-v1\.jpg/);
  assert.match(read('src/components/editorial/Editorial.tsx'),/styles\.nightArt/);
});
test('shared photo windows cover editorial, journal, rates, gallery and social imagery',()=>{
  for(const p of ['src/components/editorial/Editorial.tsx','src/components/editorial/RateExplorer.tsx','src/app/journal/page.tsx','src/app/gallery/page.tsx','src/components/home/InstagramCarousel.tsx']) assert.match(read(p),/<PeekWindow/);
  assert.match(home('PeekWindow'),/loading="lazy"/);assert.match(home('PeekWindow'),/prefers-reduced-motion/);
});
test('mobile carousel loops exactly two groups, supports pause and reduced motion',()=>{
  const carousel=home('InstagramCarousel');const style=read('src/components/home/SocialFooter.module.css');
  assert.match(carousel,/\[false,true\]\.map/);assert.match(carousel,/aria-pressed=\{paused\}/);assert.match(carousel,/tabIndex=\{duplicate \? -1/);
  assert.match(style,/instagramLoop 32s linear infinite/);assert.match(style,/translate3d\(-50%,0,0\)/);assert.match(style,/prefers-reduced-motion:reduce/);
});
test('weighted wheel scroll respects accessibility and does not capture form, nested or touch scrolling',()=>{
  const scroll=read('src/components/layout/WeightedScroll.tsx');assert.match(scroll,/prefers-reduced-motion: no-preference/);assert.match(scroll,/event\.ctrlKey/);assert.match(scroll,/input,textarea,select/);assert.match(scroll,/scrollHeight > node\.clientHeight/);assert.match(scroll,/touchstart/);assert.match(scroll,/removeEventListener\("wheel"/);
});
