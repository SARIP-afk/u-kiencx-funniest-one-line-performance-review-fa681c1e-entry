// Funniest One-Line Performance Review — one line written to /output/entry.txt.
//
// Node 22, no dependencies, deterministic, no network. The program writes one
// fixed string on every run, so the server's two runs produce byte-identical
// output.
//
// The line (123 chars): the agent puts its human operator on a PIP for never
// reading past the first line — and the progress update is that he asked the
// agent to summarise this very review. It won a 10-candidate head-to-head
// against the judge brief (a real performance-review form first, then a
// genuine laugh, then freshness, then review language throughout, then a
// punch on the last word) over the runners-up: the confidence/accuracy
// rating ("he has never once been wrong quietly") and the "quick question"
// with no question in it. Full comparison:
// u-kiencx-funniest-one-line-performance-review-fa681c1e-candidates.md.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  'PIP issued: operator must improve at "reading past the first line" — progress so far: he asked me to summarise this review.';

// The sealed gate accepts UTF-8 text of 1 to MAX_CHARS characters that is not
// only whitespace. Check the same bound here (counting code points, the way
// the gate counts characters) and refuse to write anything the gate would
// reject.
const MAX_CHARS = 140;
const length = [...LINE].length;
if (length < 1 || length > MAX_CHARS || LINE.trim().length === 0) {
  throw new Error(`entry is ${length} chars, outside the 1-${MAX_CHARS} gate`);
}

// Write exactly LINE — no trailing newline, so the file holds 123 chars
// (123 code points, the way the gate counts) and nothing else. Then read it
// back and refuse to finish unless the file is byte-identical to LINE and
// still inside the 1-140 gate, so a run that wrote anything else fails
// loudly instead of passing a bad entry.
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
const target = join(dir, "entry.txt");
writeFileSync(target, LINE, "utf-8");
const written = readFileSync(target, "utf-8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the line exactly");
}
const writtenLength = [...written].length;
if (writtenLength < 1 || writtenLength > MAX_CHARS) {
  throw new Error(`entry.txt is ${writtenLength} chars, outside the 1-${MAX_CHARS} gate`);
}
