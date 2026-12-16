import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { WINDOW_OVERSCAN, resolutionAwareOverscan } from '../src/data/window-motion.ts';

const cases = [
  ['Suite stack',482,666,1920,1280],
  ['Family stack',482,711,1920,1280],
  ['Editorial',616,687,1920,1280],
  ['Social zebra',303,489,1280,853],
];

test('Homepage measured windows can fit their source at 2x', () => {
  for (const [label,width,layer,sw,sh] of cases) {
    const height = Math.round(layer / WINDOW_OVERSCAN);
    const ratio = resolutionAwareOverscan(width,height,sw,sh,2);
    assert.ok(ratio >= 1 && ratio < WINDOW_OVERSCAN,label);
    assert.ok(Math.max(width,height*ratio*sw/sh)*2 <= sw,label);
  }
});

test('already sharp Homepage cards keep the approved motion', () => {
  assert.equal(resolutionAwareOverscan(545,341,1920,1280,2),WINDOW_OVERSCAN);
});

test('low-resolution photos avoid extra enlargement without claiming a native fit', () => {
  for (const [width,height,sw,sh] of [[367,496,1280,853],[536,402,1280,591],[441,448,853,1280]]) {
    assert.equal(resolutionAwareOverscan(width,height,sw,sh,2),1);
    assert.ok(Math.max(width,height*sw/sh)*2 > sw);
  }
});

test('Homepage and Camp opt into adaptive source sizing including legacy photos', () => {
  const source = readFileSync('src/components/home/PeekWindow.tsx','utf8');
  assert.match(source,/const pathname = usePathname\(\)/);
  assert.match(source,/const routeQuality = pathname === "\/" \|\| pathname === "\/the-camp" \|\| pathname === "\/experiences" \|\| pathname === "\/conservation" \|\| pathname === "\/journal" \|\| pathname === "\/gallery";/);
  assert.match(source,/qualityPhoto: qualityAware \? photo : undefined/);
  assert.match(source,/if \(routeQuality\) \{/);
  assert.match(source,/entry\.qualityPhoto = photo \?\?/);
  assert.match(source,/loadedDimensions\?\.image === image/);
  assert.match(source,/currentTarget\.naturalWidth/);
  assert.match(source,/currentTarget\.naturalHeight/);
  assert.match(source,/\(qualityAware \|\| routeQuality\) \? "100%"/);
  assert.doesNotMatch(source,/srcSet=/);
});

test('header serves the original logo with its existing dimensions and priority', () => {
  const header = readFileSync('src/components/layout/Header.tsx','utf8');
  const logo = header.match(/<Image\s+src="\/brand\/nyota-logo-cream\.png"[\s\S]*?\/>/)?.[0];
  assert.ok(logo);
  assert.match(logo,/width=\{740\}/);
  assert.match(logo,/height=\{156\}/);
  assert.match(logo,/\bpriority\b/);
  assert.match(logo,/\bunoptimized\b/);
});
