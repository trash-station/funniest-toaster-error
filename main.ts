// The Funniest Toaster Error Message — make.fun bounty entry
//
// One line, written to /output/entry.txt, where the sealed gate scorer
// reads it (UTF-8 text, 1 to 120 characters, not only white space).
//
// The line:
//   "Error: the crumb tray has unionized. Toasting suspended indefinitely."
//
// Design, against the judge's brief (weighed in this order):
// 1. A real error message — it opens with "Error:", states the fault,
//    then states the consequence, exactly like an appliance display.
// 2. Freshness — the surprise comes from a labour dispute, not from a
//    bread pun. No "toast", no "crumby", no "404: bread not found":
//    the joke lives somewhere the obvious toaster puns never go.
// 3. Tightness — 69 characters, every word earns its place, no filler.
// 4. One voice — deadpan and bureaucratic from the first word to the
//    last; the toaster reports the situation the way a printer reports
//    a paper jam.
// 5. Lands on a single read — the whole joke is in the one sentence;
//    nothing needs a second sentence to make sense.
//
// Deterministic by construction: one constant string, no randomness,
// no clock, no environment, no network. The file is written with no
// trailing newline so the entry stays as small as possible (the
// tie-break favours the smaller text).

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Error: the crumb tray has unionized. Toasting suspended indefinitely.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(ENTRY);
