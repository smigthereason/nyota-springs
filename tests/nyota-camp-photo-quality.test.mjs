import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { WINDOW_OVERSCAN, resolutionAwareOverscan, windowShift, centeredWindowShift } from '../src/data/window-motion.ts';

const budget = (w, h, sw, sh, ratio, dpr = 2) => Math.max(w, h * ratio * sw / sh) * dpr;
const frameHeight = layer => Math.round(layer / WINDOW_OVERSCAN);

test('Camp river, eagle and people photos fit native pixels at measured Retina layout', () => {
  for (const [name,w,layer,sw,sh] of [
    ['river',586,545,1920,1080],
    ['eagle',544,539,1269,844],
    ['people',586,545,1200,800],
  ]) {
    const h = frameHeight(layer);
    const ratio = resolutionAwareOverscan(w,h,sw,sh,2);
    assert.ok(ratio >= 1 && ratio < WINDOW_OVERSCAN, name);
    assert.ok(budget(w,h,sw,sh,ratio) <= sw, name);
  }
});

test('Camp land and dining photos retain the full approved overscan when sharp', () => {
  for (const [w,layer,sw,sh] of [[520,516,1920,1280],[586,545,1920,1280]]) {
    const h = frameHeight(layer);
    assert.equal(resolutionAwareOverscan(w,h,sw,sh,2),WINDOW_OVERSCAN);
    assert.ok(budget(w,h,sw,sh,WINDOW_OVERSCAN) <= sw);
  }
});

test('Camp wildlife banner stops adding overscan when its base width exceeds the source', () => {
  const w=1152,h=frameHeight(1142),sw=1920,sh=1280;
  const ratio=resolutionAwareOverscan(w,h,sw,sh,2);
  assert.equal(ratio,1);
  assert.ok(budget(w,h,sw,sh,ratio)>sw);
  assert.ok(budget(w,h,sw,sh,ratio)<budget(w,h,sw,sh,WINDOW_OVERSCAN));
  assert.equal(centeredWindowShift(20,windowShift(0,h,800,0),100,0),0);
});

test('Camp route uses decoded dimensions for legacy photos without broadening other routes', () => {
  const source=readFileSync('src/components/home/PeekWindow.tsx','utf8');
  assert.match(source,/const routeQuality = pathname === "\/" \|\| pathname === "\/the-camp" \|\| pathname === "\/experiences" \|\| pathname === "\/conservation" \|\| pathname === "\/journal" \|\| pathname === "\/gallery";/);
  assert.match(source,/if \(routeQuality\) \{/);
  assert.match(source,/entry\.qualityPhoto = photo \?\?/);
  assert.match(source,/loadedDimensions\?\.image === image/);
  assert.match(source,/if \(!routeQuality \|\| photo \|\| !currentTarget\.naturalWidth \|\| !currentTarget\.naturalHeight\) return;/);
  assert.match(source,/\(qualityAware \|\| routeQuality\) \? "100%"/);
  assert.match(source,/qualityPhoto: qualityAware \? photo : undefined/);
  assert.doesNotMatch(source,/srcSet=/);
});
