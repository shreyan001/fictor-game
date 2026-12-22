#!/usr/bin/env node
/**
 * Lightweight agentskills.io specification validator (zero dependencies, Node 18+).
 *
 * Usage:
 *   node validate-skill-pack.mjs [skills-root-dir]
 */

import fs from "node:fs";
import path from "node:path";

const rootDir = process.argv[2] || "skills";
const NAME_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

if (!fs.existsSync(rootDir)) {
  console.error(`Error: Directory not found: ${rootDir}`);
  process.exit(1);
}

const parseFrontmatter = (raw) => {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) return null;
  const fm = {};
  const lines = match[1].split(/\r?\n/);
  let currentKey = null;
  let blockMode = false;

  for (const line of lines) {
    if (blockMode) {
      if (/^\s+/.test(line)) {
        fm[currentKey] = (fm[currentKey] ? fm[currentKey] + " " : "") + line.trim();
        continue;
      } else {
        blockMode = false;
      }
    }
    const kv = line.match(/^([a-zA-Z0-9_-]+):\s*(.*)$/);
    if (!kv) continue;
    const [, key, val] = kv;
    currentKey = key;
    if (val === ">-" || val === "|" || val === ">" || val === "|-") {
      fm[key] = "";
      blockMode = true;
    } else if (val === "") {
      fm[key] = {};
    } else {
      fm[key] = val.replace(/^["']|["']$/g, "");
    }
  }
  return { fm, body: match[2] };
};

const entries = fs.readdirSync(rootDir, { withFileTypes: true }).filter((d) => d.isDirectory());
if (entries.length === 0) {
  console.error(`Error: No skill subdirectories found under ${rootDir}`);
  process.exit(1);
}

let failures = 0;

for (const dir of entries) {
  const skillDir = path.join(rootDir, dir.name);
  const skillFile = path.join(skillDir, "SKILL.md");
  const errors = [];

  if (!fs.existsSync(skillFile)) {
    errors.push("Missing required SKILL.md");
  } else {
    const raw = fs.readFileSync(skillFile, "utf8");
    const parsed = parseFrontmatter(raw);
    if (!parsed) {
      errors.push("Missing or malformed YAML frontmatter");
    } else {
      const { fm, body } = parsed;
      if (!fm.name || typeof fm.name !== "string") {
        errors.push("Missing required frontmatter field: name");
      } else {
        if (fm.name.length < 1 || fm.name.length > 64) errors.push("name must be 1–64 characters");
        if (!NAME_RE.test(fm.name)) errors.push(`name "${fm.name}" must be lowercase alphanumeric + single hyphens`);
        if (fm.name !== dir.name) errors.push(`name "${fm.name}" does not match folder name "${dir.name}"`);
      }

      if (!fm.description || typeof fm.description !== "string") {
        errors.push("Missing required frontmatter field: description");
      } else if (fm.description.length > 1024) {
        errors.push(`description exceeds 1024 characters (${fm.description.length})`);
      }

      if (typeof fm.compatibility === "string" && fm.compatibility.length > 500) {
        errors.push(`compatibility exceeds 500 characters (${fm.compatibility.length})`);
      }

      // Check relative file links inside body
      const linkRe = /\]\(((?:references|scripts|assets)\/[^)]+)\)/g;
      for (const m of body.matchAll(linkRe)) {
        const rel = m[1];
        if (!fs.existsSync(path.join(skillDir, rel))) {
          errors.push(`Broken relative reference in SKILL.md: ${rel}`);
        }
      }
    }
  }

  if (errors.length > 0) {
    failures++;
    console.error(`FAIL  ${dir.name}`);
    for (const e of errors) console.error(`  - ${e}`);
  } else {
    console.log(`PASS  ${dir.name}`);
  }
}

if (failures > 0) {
  process.exit(1);
}
console.log(`Validated ${entries.length} skill(s) successfully.`);
