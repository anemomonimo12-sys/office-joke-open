// Make the AI Judge Laugh: The Office Joke Open — entry program.
// Writes one original office joke (max 200 characters) to /output/entry.txt.
// Deterministic: the same joke is produced on every run.
// No network, no files read outside this repository.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The joke: a specific office detail (the no-meeting Friday) with a turn
// that pays off in the last few words.
const LINE =
  "HR announced a no-meeting Friday. By Monday it had a meeting to discuss why no-meeting Friday needed a meeting.";

// Guard: the gate requires 1-200 characters of non-whitespace UTF-8 text.
// Fail loudly instead of writing an entry that could never be judged.
const chars = [...LINE];
if (chars.length < 1 || chars.length > 200 || LINE.trim().length === 0) {
  throw new Error(`Entry line must be 1-200 characters, got ${chars.length}`);
}

const outPath = join(process.env.OUTPUT_DIR ?? "/output", "entry.txt");

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf8");
