import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const repairs=JSON.parse(readFileSync('src/data/media-repairs.json','utf8'));
const keys=['about','privateCamp','river','dining','people','ambience'];
const old=Object.keys(repairs);
const envNames=['NEXT_PUBLIC_NYOTA_ABOUT_IMAGE','NEXT_PUBLIC_NYOTA_PRIVATE_CAMP_IMAGE','NEXT_PUBLIC_NYOTA_CAMP_RIVER_IMAGE','NEXT_PUBLIC_NYOTA_CAMP_DINING_IMAGE','NEXT_PUBLIC_NYOTA_CAMP_PEOPLE_IMAGE','NEXT_PUBLIC_NYOTA_ACCOMMODATION_AMBIENCE_IMAGE'];
const base='https://nyotasprings.com/wp-content/uploads/';
const byKey=[
  'nyota-gallery/set-7/IMG_3200-scaled.jpg',
  'nyota-gallery/set-6/IMG_4485-scaled.jpg',
  'nyota-gallery/set-10/IMG_3940-scaled.jpg',
  'nyota-gallery/set-1/IMG_2587-scaled.jpg',
  'nyota-gallery/set-10/IMG_3899-scaled.jpg',
  'nyota-gallery/set-6/IMG_4437-scaled.jpg',
].map(path=>base+path);
test('all six repair assets are present and are JPEG files',()=>{
  assert.equal(old.length,6);
  for (const path of Object.values(repairs)) {
    const bytes=readFileSync('public'+path);
    assert.ok(bytes.length>10000,path);
    assert.equal(bytes.subarray(0,2).toString('hex'),'ffd8',path);
  }
});
test('legacy environment values resolve to the local media repair files',async()=>{
  for(let i=0;i<keys.length;i++)process.env[envNames[i]]=byKey[i];
  const {media}=await import('../src/data/media.ts');
  for(let i=0;i<keys.length;i++)assert.equal(media[keys[i]],repairs[byKey[i]],keys[i]);
});
test('logo compatibility path matches the existing brand asset',()=>{
  assert.deepEqual(readFileSync('public/logo.png'),readFileSync('public/brand/nyota-logo-cream.png'));
});
