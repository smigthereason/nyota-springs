import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { seasons, seasonDates, residencyOptions, suiteRates, activities, rateEnquiry, allowedChoice } from '../src/data/rates.ts';
import { journal } from '../src/data/journal.ts';
import { media } from '../src/data/media.ts';
const curated=JSON.parse(readFileSync('src/data/gallery-curated.json','utf8'));
test('all 30 resident and non-resident rate cells match the supplied STO sheet',()=>{
  assert.deepEqual(suiteRates.map(r=>r.kes),[[35000,30000,24000],[30000,27000,20000],[40000,35000,28000],[42000,35000,30000],[35000,28000,20000]]);
  assert.deepEqual(suiteRates.map(r=>r.usd),[[480,390,300],[450,350,270],[500,425,350],[520,435,370],[400,365,300]]);
  assert.equal(seasonDates.length,3);
});
test('activity rates reflect the client revision while other extras remain unchanged',()=>{
  assert.deepEqual(activities,[
    {name:"Full-day game drive",usd:80,min:"3 guests"},
    {name:"Half-day game drive",usd:60,min:"3 guests"},
    {name:"Bush breakfast",usd:40,min:"2 guests"},
    {name:"Bush dinner",usd:25,min:"2 guests"},
    {name:"Nature walk",usd:25,min:"Not stated"},
    {name:"Sundowner setup",usd:20,min:"2 guests"},
  ]);
});
test('all 30 quote selections encode the corresponding suite, occupancy, season and residency',()=>{
  for(const rate of suiteRates)for(const season of seasons)for(const residency of residencyOptions){
    const url=new URL(rateEnquiry(rate.suite,rate.occupancy,season,residency),'https://nyotasprings.com');
    assert.equal(url.pathname,'/plan-your-stay');assert.equal(url.hash,'#enquiry');
    assert.equal(url.searchParams.get('suite'),rate.suite);assert.equal(url.searchParams.get('occupancy'),rate.occupancy);assert.equal(url.searchParams.get('season'),season);assert.equal(url.searchParams.get('residency'),residency);assert.equal(url.searchParams.get('mode'),'The Full Experience');
  }
  assert.equal(allowedChoice('invalid',seasons),'');
});
test('all curated gallery files are unmodified and have their recorded SHA256',()=>{
  assert.equal(Object.keys(curated).length,16);
  for(const item of Object.values(curated)){const b=readFileSync('public'+item.path);assert.equal(createHash('sha256').update(b).digest('hex'),item.sha256);assert.match(item.galleryUrl,/^https:\/\/gallery\.nyotasprings\.com\/media-delivery\/photos-hd\//);}
  for(const k of ['standard','superior','executive','family','standardSecondary','superiorSecondary','executiveSecondary','familySecondary','galleryDining','galleryInterior'])assert.equal(media[k],curated[k].path);
});
test('journal has six distinct stories with available images and meaningful alt text',()=>{
  assert.equal(journal.length,6);assert.equal(new Set(journal.map(s=>s.id)).size,6);
  for(const story of journal){assert.ok(readFileSync('public'+story.image).length>1000);assert.ok(story.alt.length>8);if(!story.original)assert.equal(story.image,story.fallback);}
});
test('enquiry receives all selectable rate fields and includes them in the email draft',()=>{
  const page=readFileSync('src/app/plan-your-stay/page.tsx','utf8');const form=readFileSync('src/components/editorial/EnquiryForm.tsx','utf8');
  for(const name of ['suite','occupancy','season','residency','mode','activity']){assert.ok(page.includes(`first("${name}")`));assert.ok(form.includes(`name="${name}"`));assert.ok(form.includes(`value("${name}")`));}
});
test('home shows all four suite categories without white text over photos; enquiry labels centered on desktop',()=>{
  const home=readFileSync('src/components/home/AccommodationShowcase.tsx','utf8');const css=readFileSync('src/app/globals.css','utf8');
  assert.ok(home.includes('stay-collection__grid'));assert.ok(home.includes('cards.map'));assert.ok(!home.includes('stay-peek__copy'));assert.match(css,/min-width:1041px\) \{ \.hero-booking__label \{ width:100%; text-align:center/);assert.match(css,/main select \{[^}]*padding: \.85rem 2\.75rem \.85rem 1rem/);
});
