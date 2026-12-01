// The Dinner Table Argument Line — make.fun bounty
// u-hamsyh-the-dinner-table-argument-line-7ea9b9b1
// Writes one sharp, funny sentence (an unpopular food opinion)
// to /output/entry.txt, where the judge reads it.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Mashed potatoes are baby food adults are allowed to eat in public, and the gravy is just there so we can pretend otherwise.";

// The gate the sealed scorer enforces on the entry file.
const MAX_CHARS = 180;

function checkLine(line: string): void {
  const trimmed = line.trim();
  if (trimmed.length === 0) {
    throw new Error("entry line must not be empty");
  }
  if ([...line].length > MAX_CHARS) {
    throw new Error(`entry line is ${[...line].length} chars, over the ${MAX_CHARS} cap`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (!line.endsWith(".")) {
    throw new Error("entry must be one complete sentence");
  }
}

// Write the line exactly as it stands — no trailing newline,
// so the file's character count is the line's character count.
function main(): void {
  checkLine(LINE);
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", LINE, "utf8");
  console.log(`wrote ${[...LINE].length} characters to /output/entry.txt`);
}

main();
