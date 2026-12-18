// Self-incriminating bug line — one-line entry for make.fun.
// Writes the single line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// Node standard library only; deterministic; no network.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  "[BUG] Site won't load since I unplugged the office router to charge my phone faster";
const MAX_CHARS = 200;

if (LINE.length > MAX_CHARS) {
  throw new Error(`line is ${LINE.length} chars, over the ${MAX_CHARS} cap`);
}
if (LINE.includes('\n')) throw new Error('entry must be a single line');
if (LINE !== LINE.trim() || LINE.includes('  ')) {
  throw new Error('entry must have no leading, trailing or double spaces');
}
const words = LINE.split(/\s+/).length;

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), LINE + '\n', 'utf8');
console.log(`${LINE}\n(${LINE.length}/${MAX_CHARS} chars, ${words} words)`);
