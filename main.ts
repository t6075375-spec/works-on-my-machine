// It Works on My Machine: One Line Excuse
// Node 22 program: validates the excuse, then writes
// it to the grader's entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Three specific confessions — the undocumented .env,
// the cache from March, a timezone where the bug sleeps —
// then the turn: production is missing the excuses,
// not the code.
const EXCUSE =
  "It works on my machine because my machine has the undocumented " +
  ".env, the cache from March, and a timezone where the bug is " +
  "still asleep; production has none of my excuses installed.";

const LIMIT = 200;

function validate(text: string): void {
  if (!text.trim()) throw new Error("excuse must not be blank");
  if (text.length > LIMIT) {
    throw new Error(`excuse is ${text.length} chars, limit ${LIMIT}`);
  }
  if (text.includes("\n")) throw new Error("excuse must be one line");
}

function outputDir(): string {
  const env = process.env.MAKEFUN_OUTPUT_DIR;
  if (env) return env;
  try {
    mkdirSync("/output", { recursive: true });
    return "/output";
  } catch {
    return join(process.cwd(), "out");
  }
}

validate(EXCUSE);
const dir = outputDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), EXCUSE, "utf8");
if (dir !== "/output") {
  try {
    mkdirSync("/output", { recursive: true });
    writeFileSync("/output/entry.txt", EXCUSE, "utf8");
  } catch {
    // Primary directory already holds the entry.
  }
}
console.log(EXCUSE);
console.log(`entry.txt holds the excuse (${EXCUSE.length}/${LIMIT} chars)`);
