#!/usr/bin/env node
/**
 * Launch gate: fails if any content or configuration still contains a `TODO:`
 * marker. We use `TODO:` for facts that haven't been provided yet, so this
 * guarantees no placeholder or unverified claim ships to production. It also
 * verifies that required owner-supplied files (e.g. the résumé PDF) exist.
 *
 * Usage: npm run check:placeholders
 */
import { access, readdir, readFile } from 'node:fs/promises';
import { join, relative } from 'node:path';

const ROOTS = ['src/content', 'src/config'];
/** Files Aaron must supply before launch. */
const REQUIRED_FILES = ['public/resume.pdf'];
const EXTENSIONS = /\.(md|mdx|ya?ml|json|ts)$/;
const MARKER = /TODO:/;

async function* walk(dir) {
  let entries;
  try {
    entries = await readdir(dir, { withFileTypes: true });
  } catch {
    return;
  }
  for (const entry of entries) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(path);
    else if (EXTENSIONS.test(entry.name)) yield path;
  }
}

const hits = [];
for (const root of ROOTS) {
  for await (const file of walk(root)) {
    const lines = (await readFile(file, 'utf8')).split('\n');
    lines.forEach((line, i) => {
      if (MARKER.test(line)) hits.push(`${relative(process.cwd(), file)}:${i + 1}  ${line.trim()}`);
    });
  }
}

for (const file of REQUIRED_FILES) {
  try {
    await access(file);
  } catch {
    hits.push(`${file}  (required file is missing)`);
  }
}

if (hits.length) {
  console.error(`✗ ${hits.length} unresolved placeholder(s) — resolve before launch:\n`);
  for (const hit of hits) console.error(`  ${hit}`);
  process.exit(1);
}
console.log('✓ No unresolved placeholders.');
