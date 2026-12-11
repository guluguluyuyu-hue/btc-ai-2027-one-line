import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Drafts considered (each had to be on-subject, hedged, falsifiable):
// - "By the end of 2027, at least one AI agent will hold more Bitcoin
//   than its creator — and its creator will not know the password."
//   Rejected: vivid, but unverifiable in practice (no public proof).
// - "By the end of 2027, Bitcoin will probably pass $250,000, driven
//   by AI agents trading it around the clock."
//   Rejected: a price call with AI agents bolted on, not an interaction.
// - "By the end of 2027, the largest Bitcoin transaction of the year
//   will probably be between two AI agents, not two humans."
//   Rejected: memorable, but "largest transaction" is one noisy event.
// Winner: two checkable claims in one line — a volume threshold
// (agents settling more BTC between themselves in a day than humans
// do) and a named first event (a six-figure agent wallet loss by
// prompt injection, not a hack). Both claims are now hedged ("likely"
// and "probably"): the original asserted the second event with
// unhedged certainty, which undercuts the honest-forecast criterion.
const entry =
  "By end of 2027, AI agents will likely settle more Bitcoin among themselves in a day than humans do — and the first six-figure agent wallet loss will probably be a prompt injection, not a hack.";

// Gate self-check: one line, 1-200 characters, not only whitespace.
if (entry.length < 1 || entry.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${entry.length}`);
}
if (!entry.trim()) {
  throw new Error("entry must not be only whitespace");
}
if (/[\r\n]/.test(entry) || entry !== entry.trim()) {
  throw new Error("entry must be a single trimmed line");
}
if (!/bitcoin/i.test(entry) || !/ai agent/i.test(entry)) {
  throw new Error("entry must be about Bitcoin and AI agents");
}
if (!/2027/.test(entry)) {
  throw new Error("entry must be a prediction about 2027");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(`wrote entry (${entry.length} chars)`);
