// The Pillow's Alibi: One Funny Line — make.fun entry.
// Writes one funny line (122 characters, within the 1–160 gate), spoken by
// a pillow defending itself for making its owner late, to /output/entry.txt.
// The twist reverses the accusation: the pillow was the one trapped, under
// a drooling human. No trailing newline, so the judge reads exactly the line.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const LINE =
  "I didn't hold him down, Your Honor—he drooled on me all night, so technically I was the one trapped under a leaking human.";

if (LINE.length < 1 || LINE.length > 160 || LINE.includes('\n')) {
  throw new Error(`entry line violates the 1-160 one-line gate: ${LINE.length} chars`);
}
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LINE, 'utf8');
