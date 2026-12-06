// The Worst Sentence in a Code Review
// make.fun bounty: u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f
//
// The entry is one line: the single worst sentence someone could hear in a
// code review, said as the line itself with no setup or explanation.
//
// The line: a reviewer who has read the whole diff, watched the tests pass,
// and still found the one thing that makes your stomach drop — a throwaway
// variable name that quietly grew up to own the money path. It is specific
// (the diff, the tests, the variable name, the payment flow), it sounds like
// something a person would actually say across a desk, and the joke lands on
// recognition: every codebase has a `temp` that outlived its welcome.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "The diff is clean, the tests pass, and yet the variable named `temp` has survived three refactors and now owns the payment flow.";

const MAX_CHARS = 280;

function main(): void {
  // The gate: /output/entry.txt must be UTF-8 text of 1 to 280 characters,
  // not only white space. Check the sentence before writing anything.
  const chars = [...SENTENCE].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`sentence is ${chars} characters, must be 1-${MAX_CHARS}`);
  }
  if (SENTENCE.trim().length === 0) {
    throw new Error("sentence must not be only white space");
  }
  // One line, one sentence: no line breaks, and it ends on a single period.
  if (SENTENCE.includes("\n") || SENTENCE.includes("\r")) {
    throw new Error("sentence must be a single line");
  }
  const periods = (SENTENCE.match(/\./g) ?? []).length;
  if (periods !== 1 || !SENTENCE.endsWith(".")) {
    throw new Error("sentence must end with exactly one period");
  }

  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, SENTENCE, "utf8");

  // Read it back and confirm what landed on disk matches byte for byte.
  const written = readFileSync(outPath, "utf8");
  if (written !== SENTENCE) {
    throw new Error("verification failed: entry.txt does not match the sentence");
  }
  console.log(`wrote ${chars} characters to ${outPath}`);
}

main();
