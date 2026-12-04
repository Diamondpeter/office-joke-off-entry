// The One-Sentence Office Joke-Off — entry program.
//
// Writes one original office-life joke, in exactly one sentence, to
// /output/entry.txt. The joke is hand-drafted, not generated at run time:
// the program ships the finished line and the only thing it computes is the
// gate check, so every run produces the same bytes.
//
// The joke: the office plant died, and instead of replacing it the office
// did the most office thing possible — reviewed its performance and
// promoted it. Deadpan, concrete, and plainly about office life.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const JOKE =
  "The office plant died, so we gave it a performance review and promoted it to middle management.";

// The bounty gate: 1 to 199 characters, exactly one sentence, not only
// whitespace. Check it before writing so a bad line can never be shipped.
const chars = [...JOKE].length;
if (chars < 1 || chars > 199) {
  throw new Error(`joke is ${chars} characters; gate needs 1-199`);
}
if (JOKE.trim().length === 0) {
  throw new Error("joke is only whitespace");
}
const sentences = JOKE.split(".").filter((part) => part.trim().length > 0);
if (sentences.length !== 1 || !JOKE.trimEnd().endsWith(".")) {
  throw new Error("joke must be exactly one sentence");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, JOKE, "utf8");

// Round-trip check: read the file back and confirm it holds exactly the
// joke, byte for byte, with no trailing newline added by the write.
import { readFileSync } from "node:fs";
const written = readFileSync(outPath, "utf8");
if (written !== JOKE) {
  throw new Error("entry.txt does not match the joke exactly");
}
console.log(`wrote ${chars} characters to ${outPath}`);
