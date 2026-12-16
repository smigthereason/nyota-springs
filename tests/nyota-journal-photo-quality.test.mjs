import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { WINDOW_OVERSCAN, resolutionAwareOverscan, centeredWindowShift } from '../src/data/window-motion.ts';

const frameHeight = layer => Math.round(layer / WINDOW_OVERSCAN);
const requiredWidth = (w,h,sw,sh,ratio) => Math.max(w,h*ratio*sw/sh)*2;

test('Journal migration, eagle and elephant photos reach native coverage at 2x', () => {
  const w=580,h=frameHeight(539);
  for (const [sw,sh] of [[1200,822],[1269,844],[1200,800]]) {
    const ratio=resolutionAwareOverscan(w,h,sw,sh,2);
    assert.ok(ratio>1 && ratio<WINDOW_OVERSCAN);
    assert.ok(requiredWidth(w,h,sw,sh,ratio)<=sw);
  }
});

test('Journal river retains native coverage and nearly full motion', () => {
  const w=580,h=frameHeight(539);
  const ratio=resolutionAwareOverscan(w,h,1920,1080,2);
  assert.ok(ratio>1.48 && ratio<=WINDOW_OVERSCAN);
  assert.ok(requiredWidth(w,h,1920,1080,ratio)<=1920);
});

test('Journal giraffe and honey source limitations are not masked by extra overscan', () => {
  for (const [w,layer,sw,sh] of [[687,598,1200,1800],[580,539,1200,675]]) {
    const h=frameHeight(layer);
    const ratio=resolutionAwareOverscan(w,h,sw,sh,2);
    assert.equal(ratio,1);
    assert.ok(requiredWidth(w,h,sw,sh,ratio)>sw);
    assert.equal(centeredWindowShift(20,10,100,0),0);
  }
  const h=frameHeight(539);
  assert.ok(requiredWidth(580,h,1200,675,1)<requiredWidth(580,h,1200,675,WINDOW_OVERSCAN));
});

test('Journal opts in without enabling any other new routes or changing original delivery', () => {
  const source=readFileSync('src/components/home/PeekWindow.tsx','utf8');
  assert.match(source,/const routeQuality = pathname === "\/" \|\| pathname === "\/the-camp" \|\| pathname === "\/experiences" \|\| pathname === "\/conservation" \|\| pathname === "\/journal" \|\| pathname === "\/gallery";/);
  assert.match(source,/entry\.qualityPhoto = photo \?\?/);
  assert.match(source,/currentTarget\.naturalWidth/);
  assert.match(source,/currentTarget\.naturalHeight/);
  assert.match(source,/src=\{src\}/);
  assert.doesNotMatch(source,/srcSet=/);
});
