#!/usr/bin/env node
/* Replaces the deployment placeholder domain with the real one in every
   HTML file (canonical links, Open Graph URLs, breadcrumb structured data)
   and in sitemap.xml and robots.txt.

   Usage, from raizen-websites/:
     node tools/set-domain.mjs --check                 list files that still contain the placeholder
     node tools/set-domain.mjs https://www.your-domain  replace it everywhere

   The domain must be the single main domain for all RAIZEN websites,
   written with https:// and without a trailing slash.                     */
import { readFileSync, writeFileSync, readdirSync, statSync } from "node:fs";
import { join, dirname, resolve, relative } from "node:path";

const PLACEHOLDER = "https://deployment-domain-placeholder.example";
const root = resolve(dirname(new URL(import.meta.url).pathname), "..");
const arg = process.argv[2];
if (!arg) { console.error("Give a domain, or --check. See the comment at the top of this file."); process.exit(2); }

const files = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    if (name === "node_modules" || name.startsWith(".")) continue;
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (name.endsWith(".html") || (dir === root && (name === "sitemap.xml" || name === "robots.txt"))) files.push(p);
  }
})(root);

const withPlaceholder = files.filter((f) => readFileSync(f, "utf8").includes(PLACEHOLDER));

if (arg === "--check") {
  for (const f of withPlaceholder) console.log("placeholder present: " + relative(root, f));
  console.log(withPlaceholder.length + " of " + files.length + " files still contain the placeholder domain.");
  process.exit(withPlaceholder.length ? 1 : 0);
}

if (!/^https:\/\/[a-z0-9.-]+\.[a-z]{2,}$/i.test(arg)) {
  console.error("Expected something like https://www.example.org (https, no path, no trailing slash).");
  process.exit(2);
}
for (const f of withPlaceholder) {
  writeFileSync(f, readFileSync(f, "utf8").split(PLACEHOLDER).join(arg).replace(/\n  <!-- DEPLOYMENT PLACEHOLDER:[\s\S]*?-->/, "").replace(/\n<!-- DEPLOYMENT PLACEHOLDER:[^\n]*-->/, "").replace(/# DEPLOYMENT PLACEHOLDER:[^\n]*\n# Replace it with:[^\n]*\n/, ""));
  console.log("updated: " + relative(root, f));
}
console.log(withPlaceholder.length + " files updated to " + arg);
