import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
const read = (path) => readFileSync(path, "utf8");
const films = JSON.parse(read("src/data/hero-films.json"));
const routes = {
  home: "src/components/home/Hero.tsx",
  camp: "src/components/camp/CampHero.tsx",
  accommodation: "src/components/accommodation/AccommodationHero.tsx",
  experiences: "src/app/experiences/page.tsx",
  conservation: "src/app/conservation/page.tsx",
  rates: "src/app/rates-packages/page.tsx",
  journal: "src/app/journal/page.tsx",
  gallery: "src/app/gallery/page.tsx",
  plan: "src/app/plan-your-stay/page.tsx",
};
test("all nine routes use their assigned film", () => {
  assert.deepEqual(Object.keys(films).sort(), Object.keys(routes).sort());
  for (const [key, path] of Object.entries(routes)) {
    assert.ok(read(path).includes(`heroFilms.${key}`), path);
    assert.match(films[key].video, /^\/media-delivery\/videos\/[a-z0-9-]+-preview-v1\.mp4$/);
    assert.match(films[key].poster, /^\/media-posters\/[a-z0-9-]+\.webp$/);
  }
});
test("all hero layout families use full viewport minimum height", () => {
  for (const path of ["src/app/globals.css", "src/components/camp/CampPage.module.css", "src/components/accommodation/AccommodationPage.module.css", "src/components/editorial/Editorial.module.css"]) {
    const hero = read(path).match(/(?:^|\n)\.hero\s*\{([^}]+)\}/)?.[1];
    assert.match(hero, /min-height:\s*100vh/);
    assert.match(hero, /min-height:\s*100svh/);
  }
  assert.doesNotMatch(read("src/components/editorial/Editorial.module.css"), /min-height:\s*(?:34rem|clamp\(35rem)/);
});
test("background film autoplays and loops, retries browser-suspended playback and preserves fallback", () => {
  const player = read("src/components/media/HeroVideo.tsx");
  for (const feature of ["muted loop playsInline autoPlay", "IntersectionObserver", "visibilitychange", "video.play()", "onError={handleError}", "poster={film.poster}"]) assert.ok(player.includes(feature), feature);
  assert.doesNotMatch(player, /Pause film|Play film|Retry film|<button|video\.pause\(|autoPlay=|localStorage|useFilmMotion/);
});
test("hero media pack contains all required nonempty files", () => {
  for (const film of Object.values(films)) {
    for (const path of Object.values(film)) {
      const local = join("public", path);
      assert.ok(existsSync(local), `Missing ${local}; extract the hero asset pack first`);
      assert.ok(statSync(local).size > 0, local);
    }
  }
});

test("custom 404 uses a valid film instead of the obsolete image prop", () => {
  const page = read("src/app/not-found.tsx");
  const key = page.match(/<EditorialHero\b[^>]*\bfilm=\{heroFilms\.(\w+)\}/)?.[1];
  assert.ok(key && films[key], "404 must select a configured film");
  assert.doesNotMatch(page, /<EditorialHero\b[^>]*\bimage=/);
});
test("all EditorialHero call sites pass a configured film", () => {
  for (const path of [...Object.values(routes).filter(p => p.startsWith("src/app/")), "src/app/not-found.tsx"]) {
    for (const match of read(path).matchAll(/<EditorialHero\b[^>]*>/g)) {
      const key = match[0].match(/\bfilm=\{heroFilms\.(\w+)\}/)?.[1];
      assert.ok(key && films[key], path);
    }
  }
  assert.match(read("src/components/media/HeroVideo.tsx"), /suppliedFilm\?\.video && suppliedFilm\?\.poster \? suppliedFilm : heroFilms\.home/);
});
