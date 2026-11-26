// One Honest Line — replacement entry for u-mfnakmal-one-honest-line-ef68037d
// Writes a single line (no trailing newline) to
// $MAKEFUN_OUTPUT_DIR/entry.txt, as the competition gate requires.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  'You said "don\'t make it too long", then asked why it was so short. I have the transcript. You do not want it.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry line must be 1–200 characters, got ${LINE.length}`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
