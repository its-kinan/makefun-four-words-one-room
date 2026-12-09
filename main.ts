// Four Words, One Room: The Line You Said Out Loud — make.fun entry.
//
// The line: one sentence of context, then the sentence said out loud in
// the interview room and regretted before the thought had finished.
// Fixed text, no input, no network, no clock: every run writes the
// same bytes to /output/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry, 91 characters / 93 bytes. The room is a job interview;
// the regret is the speaker catching themselves mid-sentence —
// "oh. Oh no."
const LINE: string =
  'The interviewer asked why I left my last job. "Honestly? My boss was an idiot — oh. Oh no."';

// The kit's program/v1 contract: the text goes to /output/entry.txt.
// $MAKEFUN_OUTPUT_DIR overrides the directory when the harness sets it.
const OUTPUT_DIR: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUTPUT_PATH: string = join(OUTPUT_DIR, "entry.txt");

// The sealed gate, checked before anything is written: 1 to 140
// characters, not only whitespace, one line — and, since the board's
// tie-break counts bytes, the byte length is capped at 140 as well.
function assertGate(text: string): void {
  const bytes: number = Buffer.byteLength(text, "utf8");
  if (
    text.length < 1 ||
    text.length > 140 ||
    bytes > 140 ||
    text.includes("\n") ||
    text.trim().length === 0
  ) {
    throw new Error(
      `line fails the entry gate: ${text.length} characters, ${bytes} bytes`,
    );
  }
}

assertGate(LINE);
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_PATH, LINE, "utf8");

// Read the file back: the run fails loudly if what landed on disk is
// not byte-for-byte the line the gate just approved.
if (readFileSync(OUTPUT_PATH, "utf8") !== LINE) {
  throw new Error("written entry does not match the approved line");
}
