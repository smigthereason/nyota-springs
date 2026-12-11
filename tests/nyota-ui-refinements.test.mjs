import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { WINDOW_OVERSCAN, WINDOW_SPEED, WINDOW_CENTER_ZONE, windowDistance, windowShift, easeWindowShift, centeredWindowShift } from '../src/data/window-motion.ts';
const read = path => readFileSync(path, 'utf8');
test('liquid hover grows from the bottom and reverses on mouse exit without changing geometry', () => {
  for (const path of ['src/app/globals.css','src/components/accommodation/AccommodationPage.module.css','src/components/camp/CampPage.module.css','src/components/editorial/Editorial.module.css','src/components/home/SocialFooter.module.css']) {
    const css=read(path).split('/* Liquid hover:')[1];
    assert.match(css,/background-size: 100% 0%/);
    assert.match(css,/background-position: center bottom/);
    assert.match(css,/background-size \.65s cubic-bezier\(\.42,0,\.58,1\)/);
    assert.match(css,/\(hover: hover\)/);
    assert.match(css,/focus-visible/);
    assert.match(css,/background-size: 100% 100%/);
    assert.match(css,/prefers-reduced-motion: reduce/);
  }
});
test('FAQ expands and collapses with the same 800 ms ease-in-out transition', () => {
  const css=read('src/components/editorial/FaqAccordion.module.css');
  assert.match(css,/grid-template-rows \.8s cubic-bezier\(\.42,0,\.58,1\), opacity \.8s ease-in-out/);
  assert.match(css,/\.item\[data-expanded=true\] \.answer \{ grid-template-rows: 1fr; opacity: 1; \}/);
  assert.match(css,/\.clip \{ min-height: 0; overflow: hidden; \}/);
  assert.match(css,/prefers-reduced-motion: reduce/);
});
test('all photographic windows use the same refined Welcome motion profile and cover fit', () => {
  assert.equal(WINDOW_OVERSCAN,1.4875); assert.equal(WINDOW_SPEED,.375);
  assert.ok(Math.abs((WINDOW_OVERSCAN - 1) / .65 - .75) < 1e-12);
  for(const path of readdirSync('src',{recursive:true}).filter(p=>p.endsWith('.tsx'))) {
    const source=read('src/'+path);
    for(const instance of source.matchAll(/<PeekWindow\b[\s\S]*?\/>/g)) assert.doesNotMatch(instance[0],/\b(?:speed|overscan)=/);
  }
  const source=read('src/components/home/PeekWindow.tsx');
  assert.match(source,/WINDOW_OVERSCAN \* 100/);assert.match(source,/frameElement\.clientHeight/);assert.match(source,/ResizeObserver/);
  const css=read('src/components/home/PeekWindow.module.css');
  assert.match(css,/object-fit:cover/);assert.match(css,/overflow: hidden/);assert.match(css,/prefers-reduced-motion: reduce/);
});
test('photographic motion follows scroll direction, stays inside mask and eases consistently', () => {
  assert.equal(windowShift(200,400,800,130),0);
  assert.equal(windowShift(400,400,800,130),-75);
  assert.equal(windowShift(0,400,800,130),75);
  assert.equal(windowShift(-10000,400,800,130),130);
  assert.equal(windowShift(10000,400,800,130),-130);
  assert.equal(windowShift(10000,400,800,0),0);
  let a=0,b=0;for(let i=0;i<15;i++)a=easeWindowShift(a,130,1000/60);for(let i=0;i<30;i++)b=easeWindowShift(b,130,1000/120);
  assert.ok(Math.abs(a-b)<1e-6);assert.ok(a>0&&a<130);
});

test('window reaches its neutral focal position at the viewport midpoint regardless of animation lag', () => {
  for (const viewport of [320, 390, 768, 844, 1280]) {
    for (const height of [100, 260, 540]) {
      const top=(viewport-height)/2;
      assert.equal(windowDistance(top,height,viewport),0);
      const limit=(WINDOW_OVERSCAN-1)*height/2-1;
      for(const lag of [-limit,0,limit]) {
        assert.equal(centeredWindowShift(lag,windowShift(top,height,viewport,limit),0,limit),0);
      }
    }
  }
  const source=read('src/components/home/PeekWindow.tsx');
  assert.match(source,/window\.visualViewport/);
  assert.match(source,/centeredWindowShift\(currentShift, targetShift, distance, limit\)/);
  assert.match(source,/viewport\?\.removeEventListener\("resize", requestUpdate\)/);
  assert.match(source,/objectPosition: position/);
});
test('midpoint correction blends smoothly, preserves outer easing and never exposes mask edges', () => {
  const limit=96;
  for (const distance of [-200,-64,-32,-1,0,1,32,64,200]) {
    const target=Math.max(-limit,Math.min(limit,distance*WINDOW_SPEED));
    for (const lag of [-limit,0,limit]) {
      const displayed=centeredWindowShift(lag,target,distance,limit);
      assert.ok(Math.abs(displayed)<=limit);
      if(Math.abs(distance)>=WINDOW_CENTER_ZONE) assert.equal(displayed,lag);
      if(Math.abs(distance)<=1) assert.ok(Math.abs(displayed)<.5);
    }
  }
  assert.ok(Math.abs(centeredWindowShift(60,24,64,96)-centeredWindowShift(60,23.999625,63.999,96))<.001);
  assert.equal(centeredWindowShift(100,50,100,0),0);
  assert.match(read('src/components/home/PeekWindow.module.css'),/var\(--peek-height, 148\.75%\)/);
});

test('terracotta buttons use the same RGB shade at 50% rest and 100% fill; neutral controls retain their palette', () => {
  const css = read('src/app/globals.css');
  assert.match(css, /--nyota-button-fill: #b65338;/);
  assert.match(css, /--nyota-button-rest: rgb\(182 83 56 \/ 50%\);/);
  const rules = [
    ['src/app/globals.css', ['.hero-booking__action a', '.hero-booking__action button', '.about-metroluxe__more', '.stay-stack__cta', '.stay-collection__link']],
    ['src/components/accommodation/AccommodationPage.module.css', ['.textLink', '.primaryCta']],
    ['src/components/camp/CampPage.module.css', ['.primaryCta']],
    ['src/components/editorial/Editorial.module.css', ['.button']],
    ['src/components/home/SocialFooter.module.css', ['.socialButtons a']],
  ];
  for (const [path, selectors] of rules) {
    const liquid = read(path).split('/* Liquid hover:')[1].split('*/')[1];
    const solid = [...liquid.matchAll(/([^{}]+)\{([^{}]+)\}/g)].find(([, , declarations]) => declarations.includes('background-color: var(--nyota-button-rest)'));
    assert.ok(solid, path);
    assert.deepEqual(solid[1].trim().split(',').map(x => x.trim()), selectors);
    assert.match(solid[2], /--nyota-fill: var\(--nyota-button-fill\)/);
    assert.doesNotMatch(solid[2], /(?:^|;)\s*opacity\s*:/);
  }
  assert.match(css, /\.site-header__reserve, \.menu-drawer__follow a \{ --nyota-fill: #fff; \}/);
  assert.match(css, /\.hero-booking__counter button \{ --nyota-fill: #ead8c4; \}/);
  assert.match(read('src/components/accommodation/AccommodationPage.module.css'), /\.secondaryCta \{ --nyota-fill: #eee4d5; \}/);
  assert.match(read('src/components/camp/CampPage.module.css'), /\.secondaryCta \{ --nyota-fill: #f3efe6; \}/);
  assert.match(read('src/components/editorial/Editorial.module.css'), /\.outline \{ --nyota-fill: #91432d; \}/);
});


test('touch-first devices use the opaque brand colour without changing desktop hover or neutral controls', () => {
  const css = read('src/app/globals.css');
  assert.match(css, /--nyota-button-rest: rgb\(182 83 56 \/ 50%\);/);
  assert.match(css, /@media \(hover: none\), \(pointer: coarse\)\s*\{\s*:root\s*\{\s*--nyota-button-rest: var\(--nyota-button-fill\);\s*\}\s*\}/);
  assert.match(css, /--nyota-button-fill: #b65338;/);
});
