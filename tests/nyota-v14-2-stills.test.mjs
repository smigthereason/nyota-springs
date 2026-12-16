import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
const read = p => readFileSync(p, 'utf8');
const stills = JSON.parse(read('src/data/wildlife-stills-v14-2.json'));
test('five wildlife stills have unique verified files and native 4K dimensions', () => {
  assert.equal(Object.keys(stills).length, 5);
  assert.equal(new Set(Object.values(stills).map(x => x.path)).size, 5);
  for (const r of Object.values(stills)) {
    assert.equal(r.width,3840); assert.equal(r.height,2160);
    const bytes=readFileSync('public'+r.path);
    assert.equal(bytes.subarray(0,2).toString('hex'),'ffd8');
    assert.equal(createHash('sha256').update(bytes).digest('hex'),r.sha256);
  }
});
test('zebra is retained in Welcome and replaced in the five targeted content slots', () => {
  assert.match(read('src/components/home/AboutSection.tsx'), /media\.aboutSoft/);
  const discover=read('src/components/home/DiscoverSections.tsx');
  assert.match(discover,/image:wildlifeStills\.homeConservation\.path/);
  assert.doesNotMatch(discover,/homeGallery\.zebra\.path/);
  const social=read('src/components/home/SocialFooter.tsx');
  assert.match(social,/image: wildlifeStills\.homeSocial\.path/);
  const camp=read('src/components/camp/CampStory.tsx');
  assert.match(camp,/image=\{wildlifeStills\.campWoodland\.path\}/);
  assert.match(camp,/wildlife: wildlifeStills\.campWildlife\.path/);
  assert.doesNotMatch(camp,/label="[^"]*zebra/i);
  assert.match(read('src/app/experiences/page.tsx'), /image:wildlifeStills\.experiencesGameDrives\.path/);
});
