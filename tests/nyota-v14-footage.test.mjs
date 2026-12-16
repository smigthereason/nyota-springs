import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';

const read = path => JSON.parse(readFileSync(path, 'utf8'));
const films = read('src/data/hero-films.json');
const review = read('src/data/hero-footage-v14.json');

test('V14 footage assignments, genuine source dimensions and encoded assets are verified', () => {
  assert.equal(review.length, 8);
  assert.equal(new Set(review.map(r => r.route)).size, 8);
  assert.ok(review.every(r => r.route !== 'home'));
  for (const r of review) {
    assert.deepEqual(films[r.route], r.film);
    assert.equal(r.desktop.width, r.sourceWidth);
    assert.equal(r.desktop.height, r.sourceHeight);
    assert.ok(r.mobile.width <= r.sourceWidth && r.mobile.height <= r.sourceHeight);
    assert.ok(r.mobile.bytes < r.desktop.bytes * .8);
    for (const key of ['video', 'mobileVideo', 'poster']) {
      const file = 'public' + r.film[key];
      const bytes = readFileSync(file);
      assert.equal(createHash('sha256').update(bytes).digest('hex'), r.sha256[key]);
      assert.ok(statSync(file).size > 0);
      if (key === 'poster') {
        assert.equal(bytes.subarray(0,4).toString(), 'RIFF');
        assert.equal(bytes.subarray(8,12).toString(), 'WEBP');
      } else {
        assert.equal(bytes.subarray(4,8).toString(), 'ftyp');
      }
    }
  }
  const walk = review.find(r => r.route === 'conservation');
  assert.equal(walk.original, '20260325_174644.mp4');
  assert.equal(walk.sourceHeight, 720);
});
