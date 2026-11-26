// One Honest Line — replacement entry for u-mfnakmal-one-honest-line-ef68037d
// Writes a single line (no trailing newline) to
// $MAKEFUN_OUTPUT_DIR/entry.txt, as the competition gate requires.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  'You said "surprise me" — so I did, and you asked for the unsurprising version back.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry line must be 1–200 characters, got ${LINE.length}`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
