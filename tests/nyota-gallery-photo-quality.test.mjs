import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { WINDOW_OVERSCAN, resolutionAwareOverscan } from '../src/data/window-motion.ts';

const frameWidth=395, frameHeight=Math.round(440/WINDOW_OVERSCAN);
const requiredWidth=(sw,sh,ratio)=>Math.max(frameWidth,frameHeight*ratio*sw/sh)*2;

test('Gallery zebra and community photos reach native coverage at measured 2x layout',()=>{
  for(const [sw,sh] of [[1280,853],[1200,800]]) {
    const ratio=resolutionAwareOverscan(frameWidth,frameHeight,sw,sh,2);
    assert.ok(ratio>1 && ratio<WINDOW_OVERSCAN);
    assert.ok(requiredWidth(sw,sh,ratio)<=sw);
  }
});

test('Gallery sufficient originals retain the original overscan at measured layout',()=>{
  for(const [sw,sh] of [[1920,1280],[2000,1333],[2560,1707]]) {
    assert.equal(resolutionAwareOverscan(frameWidth,frameHeight,sw,sh,2),WINDOW_OVERSCAN);
    assert.ok(requiredWidth(sw,sh,WINDOW_OVERSCAN)<=sw);
  }
});

test('Gallery landscape uses the existing authentic source for preview and click-through',()=>{
  const source=readFileSync('src/app/gallery/page.tsx','utf8');
  assert.match(source,/\[campIntroGallery\.landscape\.path,"The landscape"\]/);
  assert.doesNotMatch(source,/\[media\.land,"The landscape"\]/);
  assert.match(source,/<a href=\{src\}[^>]*><PeekWindow[^>]*image=\{src\}/);
  const {landscape}=JSON.parse(readFileSync('src/data/camp-intro-gallery.json','utf8'));
  assert.equal(landscape.path,'/camp-gallery/IMG_3791.jpg');
  assert.equal(createHash('sha256').update(readFileSync('public'+landscape.path)).digest('hex'),landscape.sha256);
  assert.equal(resolutionAwareOverscan(frameWidth,frameHeight,landscape.width,landscape.height,2),WINDOW_OVERSCAN);
});

test('Gallery route enables adaptive sizing with previous routes and unchanged original delivery',()=>{
  const source=readFileSync('src/components/home/PeekWindow.tsx','utf8');
  assert.match(source,/const routeQuality = pathname === "\/" \|\| pathname === "\/the-camp" \|\| pathname === "\/experiences" \|\| pathname === "\/conservation" \|\| pathname === "\/journal" \|\| pathname === "\/gallery";/);
  assert.match(source,/entry\.qualityPhoto = photo \?\?/);
  assert.match(source,/currentTarget\.naturalWidth/);
  assert.doesNotMatch(source,/srcSet=/);
});
