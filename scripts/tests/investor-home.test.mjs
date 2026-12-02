import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";

const publicFile = (path) => new URL(`../../public/${path}`, import.meta.url);
const read = (path) => readFileSync(publicFile(path), "utf8");
const home = read("index_1.html");
const walk = read("walkthrough.html");
const homeScript = read("site/homepage.js");
const walkScript = read("site/walkthrough.js");
const contactScript = read("site/contact-form.js");

test("homepage navigation and contact point to the redesigned site", () => {
  const ids = new Set([...home.matchAll(/id="([^"]+)"/g)].map((m) => m[1]));
  for (const [, anchor] of home.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.has(anchor), anchor);
  for (const id of ["what-is-moedimai", "founder", "see-an-example", "contact"]) assert.ok(ids.has(id));
  assert.match(home, /id="contact-form" action="\/api\/interest" method="post"/);
  assert.match(contactScript, /fetch\("\/api\/interest"/);
  assert.match(home, /mailto:vivian@moedim\.ai/);
  assert.doesNotMatch(home, /<a\b[^>]*href="https?:\/\//);
});

test("homepage and walkthrough share the question and use local assets", () => {
  const question = "Can we count on this supply for our next production run?";
  assert.ok(home.includes(question));
  assert.equal(walkScript.split(question).length - 1, 2);
  for (const content of [home, walk, homeScript, walkScript]) {
    for (const [, path] of content.matchAll(/"(\/site\/[^"?#]+)"/g)) {
      assert.ok(existsSync(publicFile(path.slice(1))), path);
    }
  }
  assert.match(home, /investor-vivian\.webp/);
  assert.match(read("site/homepage.css"), /\.founder img\s*\{[^}]*height:\s*auto/);
});

test("public pages cannot request hardware capture", () => {
  for (const script of [homeScript, walkScript, contactScript]) {
    assert.doesNotMatch(script, /getUserMedia|getDisplayMedia|MediaRecorder|navigator\.geolocation/);
  }
  for (const html of [home, walk]) assert.doesNotMatch(html, /<(?:video|audio)\b|\bcapture=/);
});
