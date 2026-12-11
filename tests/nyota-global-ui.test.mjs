import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { wheelDistance, nextScrollTarget, easeScroll } from '../src/data/weighted-scroll.ts';
import { faqs } from '../src/data/visitor.ts';
const read = p => readFileSync(p,'utf8');

test('drawer marks exact current route with the same hover colour', () => {
  assert.match(read('src/components/layout/MobileMenu.tsx'), /aria-current=\{pathname === item.href \? "page" : undefined\}/);
  assert.match(read('src/app/globals.css'), /\.menu-drawer__nav a:hover,\s*\.menu-drawer__nav a\[aria-current="page"\]\s*\{\s*color: var\(--nyota-rust\)/);
});
test('all route families get shared spring feedback and weighted scrolling', () => {
  const layout = read('src/app/layout.tsx');
  for(const component of ['WeightedScroll','SpringFeedback']) assert.match(layout,new RegExp(`<${component}\\b`));
  assert.match(layout,/data-scroll-behavior="smooth"/);
  const spring=read('src/components/layout/SpringFeedback.tsx');
  assert.match(spring,/target\.animate/); assert.match(spring,/scale: "1\.025"/);
  assert.match(spring,/prefers-reduced-motion/); assert.match(spring,/aria-disabled=true/);
  assert.doesNotMatch(spring,/preventDefault|stopPropagation/);
  for(const path of ['src/components/home/AccommodationShowcase.tsx','src/components/camp/CampStory.tsx','src/components/accommodation/AccommodationStory.tsx','src/components/editorial/RateExplorer.tsx','src/components/layout/Header.tsx']) assert.match(read(path),/data-spring=""/);
});
test('films autoplay and loop without controls or a persisted on/off preference', () => {
  const player=read('src/components/media/HeroVideo.tsx');
  assert.match(player,/muted loop playsInline autoPlay preload=/);
  assert.doesNotMatch(player,/<button|Pause film|Play film|\bvideo\.pause\(|useFilmMotion|localStorage/);
  assert.match(player,/pointerdown/); assert.match(player,/video\.play\(\)/);
  assert.doesNotMatch(read('src/components/layout/MobileMenu.tsx'),/FilmPreference|Background films/);
  assert.doesNotMatch(read('src/app/layout.tsx'),/FilmMotion/);
  assert.doesNotMatch(read('src/app/globals.css'),/film-preference/);
  assert.equal(existsSync('src/components/layout/FilmMotion.tsx'),false);
});
test('FAQ keeps all eight original answers and accessible expandable controls', () => {
  assert.equal(faqs.length,8);
  assert.match(read('src/app/plan-your-stay/page.tsx'),/<FaqAccordion items=\{faqs\}\/>/);
  const faq=read('src/components/editorial/FaqAccordion.tsx');
  for(const pattern of [/aria-expanded=\{expanded\}/,/aria-controls=/,/aria-labelledby=/,/inert=\{!expanded\}/,/previous === index \? null : index/,/item\.text/]) assert.match(faq,pattern);
  const css=read('src/components/editorial/FaqAccordion.module.css');
  assert.match(css,/grid-template-rows: 0fr/);assert.match(css,/grid-template-rows: 1fr/);assert.match(css,/prefers-reduced-motion: reduce/);
});
test('fine trackpad deltas are weighted and long wheel bursts are bounded', () => {
  assert.equal(wheelDistance(10,0,800),6.4);
  assert.equal(wheelDistance(3,1,800),30.72);
  assert.ok(Math.abs(wheelDistance(10000,0,800)-440)<1e-8);
  assert.ok(Math.abs(wheelDistance(-10000,0,800)+440)<1e-8);
  assert.equal(nextScrollTarget(100,760,440,800,10000),780);
  assert.equal(nextScrollTarget(25,25,-200,800,10000),0);
  assert.equal(nextScrollTarget(980,980,200,800,1000),1000);
  const scroll=read('src/components/layout/WeightedScroll.tsx');
  assert.doesNotMatch(scroll,/Math\.abs\(event\.deltaY\) < 80/);
  assert.match(scroll,/\[pathname\]/);assert.match(scroll,/hashchange/);
});
test('easing is frame-rate independent and settles without overshoot', () => {
  let slow=0, fast=0;
  for(let i=0;i<30;i++) slow=easeScroll(slow,500,1000/60);
  for(let i=0;i<60;i++) fast=easeScroll(fast,500,1000/120);
  assert.ok(Math.abs(slow-fast)<.001);
  assert.ok(slow<500 && slow>450);
  assert.equal(easeScroll(499.5,500,16),500);
  assert.equal(easeScroll(500.5,500,16),500);
});
