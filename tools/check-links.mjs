#!/usr/bin/env node
/* Checks every local href/src in every HTML file, including #fragment targets,
   plus every link the shared navigation (js/components.js) can render.
   Usage (from raizen-websites/):  node tools/check-links.mjs                */
import { readFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { join, dirname, resolve, relative } from "node:path";

const root = resolve(dirname(new URL(import.meta.url).pathname), "..");
const htmlFiles = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    if (name === "node_modules" || name.startsWith(".")) continue;
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (name.endsWith(".html")) htmlFiles.push(p);
  }
})(root);

const idsOf = (file) => new Set([...readFileSync(file, "utf8").matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
let errors = 0, checked = 0;
const fail = (file, msg) => { errors++; console.error(`BROKEN  ${relative(root, file)}: ${msg}`); };

function check(file, url) {
  if (/^(https?:|mailto:|tel:|data:)/.test(url)) return;
  checked++;
  const [path, hash] = url.split("#");
  const target = path ? resolve(dirname(file), path) : file;
  if (!existsSync(target)) return fail(file, `${url} (file not found)`);
  if (hash && target.endsWith(".html") && !idsOf(target).has(hash)) fail(file, `${url} (no element with id="${hash}")`);
}

for (const file of htmlFiles) {
  const html = readFileSync(file, "utf8");
  for (const m of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) check(file, m[1]);
  for (const m of html.matchAll(/<meta property="og:image" content="([^"]+)"/g)) check(file, m[1]);
}

/* Navigation config: every built page must exist; unbuilt pages must not. */
const cfg = readFileSync(join(root, "js/components.js"), "utf8");
const folders = Object.fromEntries([...cfg.matchAll(/(\w+): \{\s*label:[\s\S]*?folder: "([^"]*)"/g)].map((m) => [m[1], m[2]]));
for (const [key, folder] of Object.entries(folders)) {
  const block = cfg.slice(cfg.indexOf(`${key}: {`));
  const pages = block.slice(0, block.indexOf("]"));
  for (const m of pages.matchAll(/href: "([^"]+)", built: (true|false)/g)) {
    const file = join(root, folder, m[1].split("#")[0]);
    checked++;
    if (m[2] === "true") check(join(root, folder, "index.html"), m[1]);
    else if (existsSync(file)) console.warn(`NOTE    ${folder}${m[1]} exists but is marked built: false in js/components.js`);
  }
  if (!existsSync(join(root, folder, "index.html"))) fail(join(root, folder), "website home page missing");
}

console.log(`${htmlFiles.length} HTML files, ${checked} local links checked, ${errors} broken.`);
process.exit(errors ? 1 : 0);
