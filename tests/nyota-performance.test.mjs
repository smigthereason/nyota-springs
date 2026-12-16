import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
const read = path => readFileSync(path, 'utf8');
const films = JSON.parse(read('src/data/hero-films.json'));
const storyFilms = JSON.parse(read('src/data/camp-story-films.json'));
const photos = JSON.parse(read('src/data/responsive-photos.json'));

test('inline Camp films are deferred, while hero films start immediately', () => {
  const camp = read('src/components/camp/CampStory.tsx');
  assert.equal((camp.match(/<HeroVideo\b[^>]*className=\{styles\.sectionVideo\} defer\s*\/>/g) || []).length, 2);
  for (const name of ['home/Hero','camp/CampHero','accommodation/AccommodationHero','editorial/Editorial']) {
    const component = read(`src/components/${name}.tsx`);
    const hero = name === 'editorial/Editorial'
      ? component.slice(
          component.indexOf('export function EditorialHero'),
          component.indexOf('export function Section')
        )
      : component;

    assert.match(hero, /<HeroVideo\b/);
    assert.doesNotMatch(hero, /<HeroVideo\b[^>]*\bdefer\b/);
  }
  const player = read('src/components/media/HeroVideo.tsx');
  assert.match(player, /rootMargin: "300px 0px"/);
  assert.match(player, /if \(!defer \|\|/);
  assert.match(player, /source && !failed && <video/);
  assert.match(player, /if \(source === film\.mobileVideo\) setSource\(film\.video\)/);
  assert.match(player, /muted loop playsInline autoPlay/);
  assert.doesNotMatch(player, /video\.pause\(|localStorage|<button/);
});

test('all nine hero and both Camp story mobile variants are present and smaller', () => {
  const activeFilms = [...Object.values(films), ...Object.values(storyFilms)];
  const unique = new Set(activeFilms.map(film => film.mobileVideo));
  assert.equal(unique.size, 11);
  for (const film of activeFilms) {
    assert.match(film.mobileVideo, /\/mobile\/.*-mobile\.mp4$/);
    const size = statSync('public'+film.mobileVideo).size;
    assert.ok(size > 0 && size < statSync('public'+film.video).size * .8);
    assert.equal(readFileSync('public'+film.mobileVideo).subarray(4,8).toString(), 'ftyp');
  }
});

test('stored responsive variants retain every indexed original byte-for-byte and do not upscale', () => {
  assert.ok(Object.keys(photos).length >= 38);
  for (const [source, photo] of Object.entries(photos)) {
    const original = readFileSync('public'+source);
    assert.equal(createHash('sha256').update(original).digest('hex'), photo.sha256, source);
    let previous = 0;
    for (const variant of photo.variants) {
      assert.ok(variant.width > previous && variant.width <= photo.width, source);
      previous = variant.width;
      const bytes = readFileSync('public'+variant.src);
      if (variant.src.endsWith('.webp')) {
        assert.equal(bytes.subarray(0,4).toString(), 'RIFF');
        assert.equal(bytes.subarray(8,12).toString(), 'WEBP');
        assert.ok(bytes.length < original.length, variant.src);
      }
    }
    assert.equal(previous, photo.width, source);
  }
});

test('photo windows share one scheduler, avoid offscreen work and serve exact source photographs', () => {
  const source = read('src/components/home/PeekWindow.tsx');
  assert.equal((source.match(/window\.addEventListener\("scroll"/g)||[]).length, 1);
  assert.match(source, /let scheduler: ReturnType<typeof createWindowScheduler>/);
  assert.match(source, /if \(document\.hidden \|\| !active\.size\)/);
  assert.match(source, /active\.delete\(entry\)/);
  assert.match(source, /height \* photo\.width \/ photo\.height/);
  assert.doesNotMatch(source, /srcSet=|photo\.variants/);
  assert.match(source, /const src = photo && image\?\.startsWith\("https:\/\/nyotasprings\.com\/wp-content\/uploads\/"\)/);
  assert.match(source, /\? image\.slice\("https:\/\/nyotasprings\.com"\.length\) : image/);
  assert.match(source, /src=\{src\}/);
  assert.match(source, /loading=\{prefetch \? "eager" : "lazy"\}/);
  assert.match(source, /src && sizes && <img/);
  assert.match(source, /<noscript>/);
  assert.match(read('src/components/home/PeekWindow.module.css'), /data-peek-active="true".*will-change: transform/);
});

test('mobile Instagram loop runs near the viewport, and both groups prefetch before scrolling', () => {
  const source = read('src/components/home/InstagramCarousel.tsx');
  assert.match(source, /prefetch=\{hasEntered\}/);
  assert.match(source, /data-in-view=\{inView\}/);
  const css = read('src/components/home/SocialFooter.module.css');
  assert.match(css, /data-in-view="false"\].*animation-play-state:paused/);
  assert.match(css, /instagramLoop 32s linear infinite/);
});

function luminance(hex) {
  const values = hex.match(/../g).map(x => parseInt(x,16)/255).map(x => x <= .04045 ? x/12.92 : ((x+.055)/1.055)**2.4);
  return .2126*values[0]+.7152*values[1]+.0722*values[2];
}
function contrast(a,b) { const [lo,hi] = [luminance(a),luminance(b)].sort((x,y)=>x-y); return (hi+.05)/(lo+.05); }
test('Camp audited text pairs exceed 4.5:1 without changing section backgrounds', () => {
  const css = read('src/components/camp/CampPage.module.css');
  for (const [fg,bg] of [['91432d','fbfaf8'],['91432d','f3efe6'],['665d52','f3efe6'],['ffdbbd','695747'],['ffdbbd','59483b'],['f3efe6','695747']]) {
    assert.ok(contrast(fg,bg) >= 4.5, `${fg}/${bg}`);
    assert.ok(css.includes('#'+fg)); assert.ok(css.includes('#'+bg));
  }
});
