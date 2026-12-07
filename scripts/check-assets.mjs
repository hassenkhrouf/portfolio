// Fails the build if a file the site links to is missing from public/.
// This catches the case where an image or the CV is deleted by accident:
// the page still builds, but the deployed site shows a broken link.

import { existsSync, statSync } from "node:fs";
import { resolve } from "node:path";

const required = [
  "public/me.jpg",
  "public/cv.pdf",
  "public/og.jpg",
  "public/favicon.svg",
  "public/robots.txt",
  "public/sitemap.xml",
  "public/fonts/inter-latin.woff2",
  "public/fonts/jetbrains-mono-latin.woff2",
  "public/work/job-board.jpg",
  "public/work/banking.jpg",
  "public/work/kids-book.jpg",
  "public/work/react-admin.jpg",
  "public/work/shop-art.jpg",
];

const missing = required.filter((file) => !existsSync(resolve(file)));
const empty = required.filter(
  (file) => existsSync(resolve(file)) && statSync(resolve(file)).size === 0
);

if (missing.length || empty.length) {
  for (const file of missing) console.error(`missing: ${file}`);
  for (const file of empty) console.error(`empty:   ${file}`);
  process.exit(1);
}

console.log(`assets ok (${required.length} files)`);
