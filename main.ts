// It Works on My Machine: One Line Excuse — entry program.
//
// Writes exactly one line to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when the grader sets it).
// The line is 181 characters, inside the gate
// (1-200 characters, UTF-8, not only white space).
//
// The line:
//   It works on my machine because my machine has the undocumented .env, the cache from March, and a timezone where the bug is still asleep; production has none of my excuses installed.
//
// Why it works: Three specific confessions — undocumented .env, ancient cache, timezone — then the turn: production lacks the excuses, not the code.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "It works on my machine because my machine has the undocumented .env, the cache from March, and a timezone where the bug is still asleep; production has none of my excuses installed.";
const MAX_CHARS = 200;

function checkLine(text: string): void {
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(`line must be 1-${MAX_CHARS} characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("line must not be only white space");
  }
  if (text.includes("\n")) {
    throw new Error("line must be a single line");
  }
}

function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv !== undefined && fromEnv !== "") return fromEnv;
  try {
    mkdirSync("/output", { recursive: true });
    return "/output";
  } catch {
    return join(process.cwd(), "out");
  }
}

function writeEntry(dir: string): string {
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, LINE, "utf8");
  return target;
}

function main(): void {
  checkLine(LINE);
  const written: string[] = [];
  const primaryDir = resolveOutputDir();
  written.push(writeEntry(primaryDir));
  if (primaryDir !== "/output") {
    try { written.push(writeEntry("/output")); } catch { /* primary already holds it */ }
  }
  for (const path of written) console.log(`wrote ${path} (${LINE.length} characters)`);
  console.log(LINE);
}

main();
