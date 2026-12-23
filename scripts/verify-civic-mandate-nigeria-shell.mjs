#!/usr/bin/env node
/**
 * Contract checks for Civic Mandate Nigeria shell + neutrality.
 * Run: node scripts/verify-civic-mandate-nigeria-shell.mjs
 */
import { readFileSync, existsSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
let failed = 0;

function ok(cond, msg) {
  if (!cond) {
    console.error("FAIL:", msg);
    failed++;
  } else {
    console.log("OK:", msg);
  }
}

function read(p) {
  return readFileSync(join(root, p), "utf8");
}

ok(existsSync(join(root, "app/states/page.tsx")), "app/states/page.tsx exists");
ok(existsSync(join(root, "app/profiles/page.tsx")), "app/profiles/page.tsx exists");
ok(existsSync(join(root, "app/methodology/page.tsx")), "app/methodology/page.tsx exists");
ok(existsSync(join(root, "lib/verification.ts")), "lib/verification.ts exists");
ok(existsSync(join(root, "lib/media-content-types.ts")), "lib/media-content-types.ts exists");

const brand = read("lib/brand.ts");
ok(brand.includes("Civic Mandate Nigeria"), "PRODUCT_NAME includes Civic Mandate Nigeria");
ok(brand.includes("PRODUCT_NAME_LEGACY"), "legacy product name retained");
const designSystem = read("docs/DESIGN-SYSTEM.md").toLowerCase();
const palette = (read("app/globals.css") + read("tailwind.config.js")).toLowerCase();
ok(designSystem.includes("empowering youth, shaping communities"), "design system uses the approved institutional tagline");
for (const color of ["#071f18", "#0b2d22", "#123b2f", "#194b3b", "#e8f0ea", "#faf9f5", "#a7833f", "#80621f", "#202923", "#4e5d54", "#e4e6df"]) {
  ok(designSystem.includes(color), `design system includes canonical palette token ${color}`);
  ok(palette.includes(color), `Civic Mandate theme includes canonical palette token ${color}`);
}

const verification = read("lib/verification.ts");
ok(verification.includes("Unverified"), "Unverified state");
ok(verification.includes("Source-linked"), "Source-linked state");
ok(verification.includes("Institution-reviewed"), "Institution-reviewed state");
ok(
  verification.includes("not an endorsement") || verification.includes("NOT endorsement"),
  "institution-reviewed is not endorsement"
);
ok(!/ISEYC Endorsed/i.test(verification), "no ISEYC Endorsed badge text");

const profiles = read("app/profiles/page.tsx");
ok(!/who to vote for/i.test(profiles) || /Not.*who to vote for/i.test(profiles), "profiles reject vote advice");
ok(
  /not endorsements?/i.test(profiles) || /never means support/i.test(profiles),
  "profiles disclaim endorsement"
);

const media = read("lib/media-content-types.ts");
ok(media.includes("requiresHumanApproval: true"), "media types require human approval");
ok(media.includes("MANDATE_STORY"), "MANDATE_STORY registered");

const header = read("components/Header.tsx");
ok(header.includes("/states"), "header links states");
ok(header.includes("/profiles"), "header links profiles");
ok(header.includes("/methodology") || header.includes("Method"), "header links methodology");
ok(header.includes("CIVIC_BRAIN_URL"), "header links Civic Brain");
ok(header.includes("NDEO_URL"), "header links Nigeria Development & Evidence Observatory");
ok(header.includes(">NDEO</a>"), "header labels the Observatory as NDEO");
ok(header.includes("hidden shrink-0 rounded px-2 py-1.5 text-forest-600 hover:bg-forest-50 sm:inline-flex"), "department links stay in wide navigation on narrow screens");
for (const department of ["education", "health", "software-technology", "civic"]) {
  ok(header.includes(department), `header links ${department} department workspace`);
}
const footer = read("components/Footer.tsx");
ok(footer.includes("CIVIC_BRAIN_URL") && footer.includes("CIVIC_OBSERVATORY_URL"), "footer links both ISEYC intelligence products");
ok(footer.includes("ISEYC_WORDMARK_SRC"), "footer displays the full approved ISEYC wordmark");
ok(footer.includes("Nigeria Development &amp; Evidence Observatory"), "footer uses the NDEO product name");
ok(footer.includes("ISEYC_TAGLINE") && brand.includes("ISEYC_TAGLINE = \"Empowering Youth. Shaping Future.\""), "footer uses the canonical institutional tagline");
for (const department of ["education", "health", "software-technology", "civic"]) {
  ok(footer.includes(department), `footer links ${department} department workspace`);
}
const brandUrl = read("lib/brand.ts");
ok(brandUrl.includes("https://iseyc-ndeo.vercel.app/"), "NDEO URL uses canonical project hostname");
ok(!brandUrl.includes("iseyc-civic-intelligence-observator.vercel.app"), "no misspelled Observatory hostname");

const constants = read("lib/constants.ts");
ok(constants.includes("\"FCT\""), "FCT in STATES");
ok((constants.match(/"[A-Z][a-z]+(?: [A-Z][a-z]+)?"/g) || []).length >= 30, "many state names present");

if (failed) {
  console.error(`\n${failed} failure(s)`);
  process.exit(1);
}
console.log("\nAll civic-mandate-nigeria shell contracts passed.");
