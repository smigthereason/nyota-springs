import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

test('Conservation land-to-kitchen story uses the exact photographer dining image instead of the roof photograph', () => {
  const page = readFileSync('src/app/conservation/page.tsx', 'utf8');
  const story = page.split('\n').find(line => line.includes('title:"From the land to the kitchen"'));
  assert.ok(story);
  assert.ok(story.includes('image:"/conservation-gallery/IMG_4431.jpg"'));
  assert.ok(story.includes('alt:"A prepared dining table in the Nyota Springs restaurant"'));
  assert.doesNotMatch(story, /image:media\.land/);
  assert.equal(createHash('sha256').update(readFileSync('public/conservation-gallery/IMG_4431.jpg')).digest('hex'),
    '53f9bcebac88fd890f2a411abd8c7ed7a10ea9a6598a049c30b3481b53f16df1');
});
