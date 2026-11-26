// Make the AI Judge Laugh: The Office Joke Open — entry program.
// Writes one original office joke (max 200 characters) to /output/entry.txt.
// Deterministic: the same joke is produced on every run.
// No network, no files read outside this repository.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The joke: a specific office detail (the no-meeting Friday) with a turn
// that pays off in the last few words.
//
// Why it works: the setup promises relief — one Friday free of meetings —
// and the punchline cancels it with a meeting about the meeting-free day
// itself. The policy meant to end meetings becomes the reason for a new
// one, so the joke is a self-defeating loop: every attempt to escape the
// calendar only feeds it. The specificity (HR, Friday, Monday) keeps it
// recognisably office life instead of a generic grumble about work.
const LINE =
  "HR announced a no-meeting Friday. By Monday it had a meeting to discuss why no-meeting Friday needed a meeting.";

// Gate check, factored out so the rule lives in one place and the entry
// writer stays a single call: 1-200 characters of non-whitespace UTF-8
// text, exactly one line. Fail loudly instead of writing an entry that
// could never be judged.
function validate_entry(line: string): void {
  const chars = [...line];
  if (chars.length < 1 || chars.length > 200 || line.trim().length === 0) {
    throw new Error(
      `Entry line must be 1-200 characters, got ${chars.length}`,
    );
  }
  if (line.includes("\n")) {
    throw new Error("Entry must be a single line");
  }
  // UTF-8 round-trip: catches any lone surrogate that would not survive
  // as valid UTF-8 text in the entry file.
  if (new TextDecoder("utf-8", { fatal: true }).decode(new TextEncoder().encode(line)) !== line) {
    throw new Error("Entry line is not valid UTF-8");
  }
}

validate_entry(LINE);

const outPath = join(process.env.OUTPUT_DIR ?? "/output", "entry.txt");

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf8");
