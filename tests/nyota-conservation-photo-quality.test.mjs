import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { WINDOW_OVERSCAN, resolutionAwareOverscan, centeredWindowShift } from '../src/data/window-motion.ts';

const frameHeight = layer => Math.round(layer / WINDOW_OVERSCAN);
const requiredWidth = (w, h, sw, sh, ratio) => Math.max(w, h * ratio * sw / sh) * 2;

test('Conservation Manzili Mara achieves native coverage with reduced overscan', () => {
  const w=616,h=frameHeight(687),sw=2000,sh=1333;
  const ratio=resolutionAwareOverscan(w,h,sw,sh,2);
  assert.ok(ratio > 1 && ratio < WINDOW_OVERSCAN);
  assert.ok(requiredWidth(w,h,sw,sh,ratio)<=sw);
});

test('Conservation 2560px landscape retains the full approved motion profile', () => {
  const w=536,h=frameHeight(598),sw=2560,sh=1440;
  assert.equal(resolutionAwareOverscan(w,h,sw,sh,2),WINDOW_OVERSCAN);
  assert.ok(requiredWidth(w,h,sw,sh,WINDOW_OVERSCAN)<=sw);
});

test('Conservation limited originals minimize overscan without claiming a native fit', () => {
  for (const [w,layer,sw,sh] of [[616,687,1280,853],[536,598,1200,800]]) {
    const h=frameHeight(layer);
    const ratio=resolutionAwareOverscan(w,h,sw,sh,2);
    assert.equal(ratio,1);
    assert.ok(requiredWidth(w,h,sw,sh,ratio)>sw);
    assert.ok(requiredWidth(w,h,sw,sh,ratio)<requiredWidth(w,h,sw,sh,WINDOW_OVERSCAN));
    assert.equal(centeredWindowShift(20,10,100,0),0);
  }
});

test('Conservation opts into adaptive sizing without changing original delivery or other routes', () => {
  const source=readFileSync('src/components/home/PeekWindow.tsx','utf8');
  assert.match(source,/const routeQuality = pathname === "\/" \|\| pathname === "\/the-camp" \|\| pathname === "\/experiences" \|\| pathname === "\/conservation" \|\| pathname === "\/journal" \|\| pathname === "\/gallery";/);
  assert.match(source,/entry\.qualityPhoto = photo \?\?/);
  assert.match(source,/currentTarget\.naturalWidth/);
  assert.match(source,/currentTarget\.naturalHeight/);
  assert.match(source,/qualityPhoto: qualityAware \? photo : undefined/);
  assert.match(source,/src=\{src\}/);
  assert.doesNotMatch(source,/srcSet=/);
});
