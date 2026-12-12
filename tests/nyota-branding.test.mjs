import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { pageMetadata, siteUrl } from "../src/data/site-metadata.ts";

const routes = [
  "/",
  "/accommodation",
  "/conservation",
  "/experiences",
  "/gallery",
  "/journal",
  "/plan-your-stay",
  "/rates-packages",
  "/the-camp"
];

test("all nine pages declare matching route-specific sharing metadata", () => {
  for (const route of routes) {
    const file = route === "/" ? "src/app/layout.tsx" : `src/app${route}/page.tsx`;
    const source = readFileSync(file, "utf8");
    const match = source.match(/pageMetadata\(\s*("(?:[^"\\]|\\.)*"),\s*("(?:[^"\\]|\\.)*"),\s*("(?:[^"\\]|\\.)*")\s*,?\s*\)/);
    assert.ok(match, file);
    const [path, title, description] = match.slice(1).map((value) => JSON.parse(value));
    assert.equal(path, route);
    const meta = pageMetadata(path, title, description);
    assert.equal(meta.openGraph.url, new URL(route, siteUrl).href);
    assert.equal(meta.alternates.canonical, meta.openGraph.url);
    assert.equal(meta.openGraph.title, title);
    assert.equal(meta.openGraph.description, description);
    assert.equal(meta.twitter.title, title);
    assert.equal(meta.twitter.description, description);
    assert.equal(meta.twitter.card, "summary_large_image");
    assert.equal(meta.openGraph.images[0].url, `${siteUrl}/nyota-social-preview-v2.png`);
    assert.equal(meta.twitter.images[0].url, meta.openGraph.images[0].url);
    assert.equal(meta.openGraph.images[0].width, 1200);
    assert.equal(meta.openGraph.images[0].height, 630);
  }
});

test("sharing image matches the Gallery asset and has correct PNG dimensions", () => {
  const image = readFileSync("public/nyota-social-preview-v2.png");
  assert.equal(createHash("sha256").update(image).digest("hex"), "814f6a7ae228f36ab267f2cb907211b33b12180e0c520613889123a76d7e08eb");
  assert.equal(image.readUInt32BE(16), 1200);
  assert.equal(image.readUInt32BE(20), 630);
});

test("favicon metadata uses the Gallery icon assets", () => {
  const layout = readFileSync("src/app/layout.tsx", "utf8");
  for (const icon of ["favicon.ico", "favicon-16x16.png", "favicon-32x32.png", "apple-touch-icon.png"]) {
    assert.ok(layout.includes(`/${icon}`), icon);
    assert.ok(readFileSync(`public/${icon}`).length > 0, icon);
  }
});
