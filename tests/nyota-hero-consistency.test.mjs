import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = path => readFileSync(path, "utf8");

const components = [
  "src/components/home/Hero.tsx",
  "src/components/camp/CampHero.tsx",
  "src/components/accommodation/AccommodationHero.tsx",
  "src/components/editorial/Editorial.tsx"
];

test("all hero families use the shared Homepage insignia", () => {
  for (const path of components) {
    const source = read(path);

    assert.match(source, /<HeroInsignia\s*\/>/);
    assert.doesNotMatch(source, /function StarOrnament/);
  }
});

test("all hero families share typography and positioning", () => {
  for (const path of components) {
    const source = read(path);

    assert.match(source, /nyota-unified-hero/);
    assert.match(source, /nyota-unified-copy/);
    assert.match(source, /nyota-hero-eyebrow/);
  }
});

test("Camp hero uses the wildlife poster without an override", () => {
  const source = read(components[1]);

  assert.match(source, /film=\{heroFilms\.camp\}/);
  assert.doesNotMatch(source, /outside-tent-poster\.jpg/);

  const films = JSON.parse(read("src/data/hero-films.json"));

  assert.equal(Object.keys(films).length, 9);

  assert.equal(films.home.poster, "/media-posters/nyota-wildlife-v1.webp");
  assert.equal(films.camp.poster, "/media-posters/nyota-v14-camp-elephant-v1.webp");
  assert.equal(new Set(Object.values(films).map(film => film.poster)).size, 9);
});

test("shared insignia retains the Homepage geometry", () => {
  const source = read(
    "src/components/media/HeroInsignia.tsx"
  );

  assert.match(source, /viewBox="0 0 250 58"/);
  assert.equal((source.match(/<path /g) || []).length, 10);
});

test("shared hero styles enforce white insignia and common heading metrics", () => {
  const css = read("src/app/globals.css");

  assert.match(css, /V13 — Unified hero design/);
  assert.match(css, /font-size: var\(--hero-title-size\)/);
  assert.match(css, /line-height: \.98/);
  assert.match(css, /fill: rgba\(255,255,255,\.98\)/);
});
