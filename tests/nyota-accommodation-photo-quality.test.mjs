import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { WINDOW_OVERSCAN, resolutionAwareOverscan, windowShift, centeredWindowShift } from '../src/data/window-motion.ts';

test('measured Retina suite photographs retain native pixels without losing all parallax', () => {
  const frame = { width: 601, height: 496.2 };
  const ratio = resolutionAwareOverscan(frame.width, frame.height, 1920, 1280, 2);
  assert.ok(ratio > 1.25 && ratio < WINDOW_OVERSCAN);
  assert.ok(Math.max(frame.width, frame.height * ratio * 1.5) * 2 <= 1920);
});

test('portrait detail windows retain the approved maximum motion when resolution permits', () => {
  assert.equal(resolutionAwareOverscan(223, 302, 1707, 2560, 2), WINDOW_OVERSCAN);
});

test('high density devices and insufficient originals do not add avoidable overscan', () => {
  const ratio = resolutionAwareOverscan(390, 400, 1920, 1280, 3);
  assert.ok(ratio >= 1 && ratio < 1.07);
  assert.ok(Math.max(390, 400 * ratio * 1.5) * 3 <= 1920);
  assert.equal(resolutionAwareOverscan(390, 500, 1920, 1280, 3), 1);
  assert.equal(resolutionAwareOverscan(1000, 400, 1920, 1280, 2), 1);
  assert.equal(resolutionAwareOverscan(0, 0, 1920, 1280, 2), 1);
});

test('all eleven Accommodation photos have source dimensions and all windows opt in', () => {
  const catalog = JSON.parse(readFileSync('src/data/accommodation-gallery.json', 'utf8'));
  const manifest = JSON.parse(readFileSync('src/data/responsive-photos.json', 'utf8'));
  assert.equal(Object.keys(catalog).length, 11);
  for (const { path } of Object.values(catalog)) {
    assert.ok(manifest[path]?.width > 0 && manifest[path]?.height > 0, path);
  }
  const story = readFileSync('src/components/accommodation/AccommodationStory.tsx', 'utf8');
  const instances = [...story.matchAll(/<PeekWindow\b[\s\S]*?\/>/g)];
  assert.equal(instances.length, 5);
  for (const [instance] of instances) assert.match(instance, /\bqualityAware\b/);
  const component = readFileSync('src/components/home/PeekWindow.tsx', 'utf8');
  assert.match(component, /qualityAware = false/);
  assert.match(component, /qualityPhoto: qualityAware \? photo : undefined/);
  assert.match(component, /window\.devicePixelRatio/);
  assert.doesNotMatch(component, /srcSet=/);
});

test('reduced travel still centres at midpoint and never moves beyond the available layer', () => {
  const ratio = resolutionAwareOverscan(601, 496.2, 1920, 1280, 2);
  const limit = (ratio - 1) * 496.2 / 2 - 1;
  assert.ok(limit > 0);
  assert.equal(centeredWindowShift(limit, windowShift(151.9, 496.2, 800, limit), 0, limit), 0);
  for (const top of [-800, 0, 200, 800]) {
    assert.ok(Math.abs(windowShift(top, 496.2, 800, limit)) <= limit);
  }
});
