// Adulthood, Reviewed in One Sentence — make.fun entry.
// The program writes one single-line product review of being an adult
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
//
// The line (winner of an 8-candidate shootout scored against the judge's
// five criteria in the README): flat-pack furniture as adulthood — no
// manual, the parts are bills, assembly takes thirty years. 17 words,
// 107 bytes, review voice throughout ("Would not buy again").
import { writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  'Would not buy again. The instructions were missing, the parts were bills, and assembly took thirty years.';

// Gate from the kit: 1 to 160 UTF-8 chars, not only whitespace, one line,
// at most 25 words. Fail loudly instead of shipping an invalid entry.
const words = LINE.trim().split(/\s+/).length;
if (
  LINE.length < 1 ||
  LINE.length > 160 ||
  LINE.trim().length === 0 ||
  LINE.includes('\n') ||
  words > 25
) {
  throw new Error(`entry violates the gate: ${LINE.length} chars, ${words} words`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE, 'utf8');
