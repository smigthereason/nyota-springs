import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
const read = path => readFileSync(path, "utf8");

test("the two existing wildlife photographs retain their sources with full-frame treatment", () => {
  const home = read("src/components/home/DiscoverSections.tsx");
  const journal = read("src/app/journal/page.tsx");
  assert.match(home, /image:wildlifeStills\.homeConservation\.path,fullFrame:true/);
  assert.match(journal, /travel\.portraitFeature/);
  assert.match(journal, /image=\{lead\.image\}/);
  const editorial = read("src/components/editorial/Editorial.module.css");
  const travel = read("src/components/editorial/TravelEditorial.module.css");
  assert.match(editorial, /\.story \.fullFramePhoto \{[^}]*aspect-ratio:16\/9/s);
  assert.match(travel, /\.feature\.portraitFeature \.featurePhoto \{[^}]*aspect-ratio:2\/3/s);
  for (const [css, selector] of [[editorial, ".story .fullFramePhoto > div"], [travel, ".feature.portraitFeature .featurePhoto > div"]]) {
    const rule = css.split(selector + " {")[1]?.split("}")[0] || "";
    assert.match(rule, /height:100%/);
    assert.match(rule, /transform:none/);
  }
});

test("Conservation corridor uses an existing deferred elephant film without changing its walking hero", () => {
  const page = read("src/app/conservation/page.tsx");
  const story = page.split('title:"A living wildlife corridor"')[1]?.split("\n")[0] || "";
  assert.match(story, /film:heroFilms\.camp/);
  assert.doesNotMatch(story, /image:media\.wildlife/);
  assert.match(page, /<EditorialHero[^>]*film=\{heroFilms\.conservation\}/);
  assert.match(read("src/components/editorial/Editorial.tsx"), /<HeroVideo film=\{item\.film\} className=\{styles\.storyFilmMedia\} defer \/>/);
  const films = JSON.parse(read("src/data/hero-films.json"));
  assert.notEqual(films.camp.video, films.conservation.video);
  for (const path of Object.values(films.camp)) assert.ok(existsSync("public" + path), path);
});
