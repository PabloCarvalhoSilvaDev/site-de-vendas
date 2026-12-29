import { readFile, readdir } from 'node:fs/promises';
import { join, extname } from 'node:path';

const ROOT = join(import.meta.dirname, '..', 'src');
const EXT = new Set(['.ts', '.html', '.css', '.scss']);

/** @type {{ id: string; pattern: RegExp; hint: string }[]} */
const CHECKS = [
  {
    id: 'ngClass',
    pattern: /\bngClass\b/,
    hint: 'Use [class.*] ou [class]="…" em vez de ngClass.',
  },
  {
    id: 'ngStyle',
    pattern: /\bngStyle\b/,
    hint: 'Use [style.*] ou [style]="…" em vez de ngStyle.',
  },
  {
    id: 'structural-directives',
    pattern: /\*ng(?:If|For|Switch)\b/,
    hint: 'Use @if, @for ou @switch.',
  },
  {
    id: 'deep-selectors',
    pattern: /::ng-deep|\/deep\/|>>>/,
    hint: 'Use host, input() no filho ou CSS custom properties.',
  },
  {
    id: 'host-decorators',
    pattern: /@Host(?:Binding|Listener)\b/,
    hint: 'Use host: { … } no @Component / @Directive.',
  },
];

async function walk(dir, files = []) {
  for (const name of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, name.name);
    if (name.isDirectory()) {
      await walk(path, files);
    } else if (EXT.has(extname(name.name))) {
      files.push(path);
    }
  }
  return files;
}

const violations = [];

for (const file of await walk(ROOT)) {
  const text = await readFile(file, 'utf8');
  const lines = text.split(/\r?\n/);
  for (const check of CHECKS) {
    lines.forEach((line, index) => {
      if (check.pattern.test(line)) {
        violations.push({
          file,
          line: index + 1,
          id: check.id,
          hint: check.hint,
          snippet: line.trim().slice(0, 120),
        });
      }
    });
  }
}

if (violations.length > 0) {
  console.error('Padrões Angular proibidos encontrados em src/:\n');
  for (const v of violations) {
    console.error(`  ${v.file}:${v.line} [${v.id}] ${v.snippet}`);
    console.error(`    → ${v.hint}\n`);
  }
  process.exit(1);
}

console.log('check-forbidden-patterns: ok');