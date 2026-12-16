import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { WINDOW_OVERSCAN, resolutionAwareOverscan, centeredWindowShift } from '../src/data/window-motion.ts';

const frameHeight = layer => Math.round(layer / WINDOW_OVERSCAN);
const requiredWidth = (w, h, sw, sh, ratio) => Math.max(w, h * ratio * sw / sh) * 2;

test('Experiences larger originals reach native coverage at the measured Retina layout', () => {
  for (const [name, sw, sh] of [['Manzili Mara',2000,1333],['IMG_3176',1920,1280]]) {
    const w=616,h=frameHeight(687);
    const ratio=resolutionAwareOverscan(w,h,sw,sh,2);
    assert.ok(ratio > 1 && ratio < WINDOW_OVERSCAN,name);
    assert.ok(requiredWidth(w,h,sw,sh,ratio)<=sw,name);
  }
});

test('Experiences already sufficient IMG_2551 retains the full motion profile', () => {
  const h=frameHeight(598);
  assert.equal(resolutionAwareOverscan(536,h,1920,1280,2),WINDOW_OVERSCAN);
  assert.ok(requiredWidth(536,h,1920,1280,WINDOW_OVERSCAN)<=1920);
});

test('Experiences small originals avoid additional enlargement even if source pixels remain insufficient', () => {
  for (const [w,layer,sw,sh] of [[616,687,1280,853],[536,598,1200,800]]) {
    const h=frameHeight(layer);
    const ratio=resolutionAwareOverscan(w,h,sw,sh,2);
    assert.equal(ratio,1);
    assert.ok(requiredWidth(w,h,sw,sh,ratio)>sw);
    assert.ok(requiredWidth(w,h,sw,sh,ratio)<requiredWidth(w,h,sw,sh,WINDOW_OVERSCAN));
    assert.equal(centeredWindowShift(20,10,100,0),0);
  }
});

test('Experiences opts in with original-source delivery and no other newly enabled routes', () => {
  const source=readFileSync('src/components/home/PeekWindow.tsx','utf8');
  assert.match(source,/const routeQuality = pathname === "\/" \|\| pathname === "\/the-camp" \|\| pathname === "\/experiences" \|\| pathname === "\/conservation" \|\| pathname === "\/journal" \|\| pathname === "\/gallery";/);
  assert.match(source,/entry\.qualityPhoto = photo \?\?/);
  assert.match(source,/currentTarget\.naturalWidth/);
  assert.match(source,/currentTarget\.naturalHeight/);
  assert.match(source,/qualityPhoto: qualityAware \? photo : undefined/);
  assert.match(source,/src=\{src\}/);
  assert.doesNotMatch(source,/srcSet=/);
});
