// Monday Morning Commit
// Writes a single-sentence git commit message explaining why production
// broke on Monday morning to /output/entry.txt.
//
// The competition is judged on the text itself: one sentence, in the voice
// of a git commit message, that is funny, plausible, quick to read, and
// fresh. The program is intentionally deterministic: it writes the same
// carefully crafted line on every run, with no network access and no
// environment input.

import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one sentence, 86 characters, plain UTF-8 text.
const ENTRY =
  "fix: prod is down because the database I tested against all weekend was prod all along";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, ENTRY + "\n", "utf8");
