import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { content, profile } from "../src/i18n.js";

const root = fileURLToPath(new URL("..", import.meta.url));
const publicPath = (file) => `${root}public${file}`;

// Collect every leaf as "a.b[0].c" so the two languages can be compared by
// shape rather than by text.
function outline(value, path = "", out = []) {
  if (Array.isArray(value)) {
    out.push(`${path}[]`);
    value.forEach((item, index) => outline(item, `${path}[${index}]`, out));
  } else if (value && typeof value === "object") {
    out.push(`${path}{}`);
    for (const key of Object.keys(value)) {
      outline(value[key], path ? `${path}.${key}` : key, out);
    }
  } else {
    out.push(`${path}:${typeof value}`);
  }
  return out;
}

const languages = Object.keys(content);

test("every language exposes the same content shape", () => {
  assert.deepEqual(languages, ["en", "fr"]);
  const expected = outline(content.en);
  for (const lang of languages.slice(1)) {
    assert.deepEqual(outline(content[lang]), expected, `${lang} drifted from en`);
  }
});

test("every work item points at an existing image and a live https demo", () => {
  for (const lang of languages) {
    for (const item of content[lang].work.items) {
      assert.match(item.demo, /^https:\/\//, `${item.name} demo is not https`);
      assert.ok(item.repo === null || /^https:\/\//.test(item.repo), `${item.name} repo is invalid`);
      assert.ok(existsSync(publicPath(item.image)), `${item.name} image is missing: ${item.image}`);
    }
  }
});

test("stats and skills are not empty", () => {
  for (const lang of languages) {
    assert.equal(content[lang].stats.length, 4);
    assert.ok(content[lang].skills.marquee.length >= 8);
    assert.ok(content[lang].skills.groups.length >= 5);
  }
});

test("no text is left as a placeholder", () => {
  const placeholders = /\b(lorem|ipsum|todo|tbd|xxx)\b/i;
  for (const lang of languages) {
    const walk = (value, path) => {
      if (typeof value === "string") {
        assert.doesNotMatch(value, placeholders, `${lang}.${path} looks like a placeholder`);
      } else if (value && typeof value === "object") {
        for (const [key, child] of Object.entries(value)) walk(child, path ? `${path}.${key}` : key);
      }
    };
    walk(content[lang], "");
  }
});

test("page metadata fits what search engines and social cards expect", () => {
  for (const lang of languages) {
    const { title, description } = content[lang].meta;
    assert.ok(title.length > 10 && title.length <= 70, `${lang} title is ${title.length} chars`);
    assert.ok(description.length >= 70 && description.length <= 160, `${lang} description is ${description.length} chars`);
  }
});

test("profile contact details are complete", () => {
  assert.match(profile.email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/);
  assert.match(profile.phone, /^\+?\d[\d\s]+$/);
  assert.match(profile.github, /^https:\/\/github\.com\/[a-z0-9-]+$/i);
  assert.match(profile.linkedin, /^https:\/\/linkedin\.com\/in\/[a-z0-9-]+$/i);
  assert.ok(existsSync(publicPath(profile.cv)), "CV is missing");
  assert.ok(existsSync(publicPath(profile.photo)), "photo is missing");
});
