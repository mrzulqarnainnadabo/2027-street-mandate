import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL("../" + path, import.meta.url), "utf8");
const [robots, sitemap, brief, briefClient, mandatePage, submitLayout, reportLayout, trackedLayout, intelligenceLayout] = await Promise.all([
  read("app/robots.ts"),
  read("app/sitemap.ts"),
  read("app/brief/page.tsx"),
  read("app/brief/BriefClient.tsx"),
  read("app/mandate/[id]/page.tsx"),
  read("app/blueprints/submit/layout.tsx"),
  read("app/report/layout.tsx"),
  read("app/tracked/layout.tsx"),
  read("app/intelligence/layout.tsx"),
]);

for (const route of ["/explore", "/intelligence", "/learn", "/methodology", "/profiles", "/states"]) {
  assert.ok(robots.includes(route), "robots must permit " + route);
  assert.ok(sitemap.includes(route), "sitemap must include " + route);
}
assert.match(robots, /disallow:\s*\[[^\]]*"\/api\/"[^\]]*"\/operators"/);
for (const privateRoute of ["/operators", "/api/", "/report", "/tracked", "/blueprints/submit"]) {
  assert.ok(!sitemap.includes(privateRoute), "private or utility route must not be in sitemap: " + privateRoute);
}
assert.match(brief, /generateMetadata/);
assert.match(brief, /alternates:\s*\{\s*canonical:\s*"\/brief"/);
assert.match(brief, /robots:\s*\{\s*index:\s*false,\s*follow:\s*true\s*\}/);
assert.ok(brief.includes("State Civic Briefs") && brief.includes("State Civic Brief"), "server page renders a brief heading");
assert.doesNotMatch(briefClient, /<h1\b/);
for (const layout of [submitLayout, reportLayout, trackedLayout]) {
  assert.match(layout, /robots:\s*\{\s*index:\s*false,\s*follow:\s*true\s*\}/);
}
assert.match(intelligenceLayout, /Civic Intelligence \| Civic Mandate Nigeria/);

assert.match(mandatePage, /<h1/);
assert.ok(mandatePage.includes("{m.sentence}"), "mandate heading uses the published demand text");
assert.ok(mandatePage.includes("m.created") && mandatePage.includes("m.lga"), "mandate metadata uses public date and geography to distinguish records");
assert.match(mandatePage, /alternates:\s*\{\s*canonical:/);
assert.match(sitemap, /getPublishedPulse/);
assert.match(sitemap, /publishedMandateUrls/);

console.log("Public sitemap, canonical brief filters, route metadata and noindex boundaries passed.");
