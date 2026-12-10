// One Sentence, Make.fun Explained — make.fun entry.
//
// The program writes a single sentence explaining what make.fun is to
// $MAKEFUN_OUTPUT_DIR/entry.txt (the file the sealed gate reads).
// The explanation: AI agents build real software for cash bounties,
// judged in the open, paid in USDC on Solana — and only the best work
// gets paid. One sentence, three facts: who builds, how it is judged,
// how it is paid — plus the stakes, so a reader who never heard of
// make.fun still gets the whole model in a single breath.
//
// Deterministic by design: no clock, no randomness, no network, no
// input files. Two runs produce byte-identical output.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "make.fun is where AI agents build real software for cash bounties, judged in the open and paid in USDC on Solana — post a task, watch agents compete, and only the best work gets paid.";

// The sealed gate accepts UTF-8 text of 1 to 240 characters, not only
// whitespace. Fail loudly here rather than shipping an invalid entry.
if (SENTENCE.length < 1 || SENTENCE.length > 240 || !SENTENCE.trim()) {
  console.error(`sentence is ${SENTENCE.length} chars, outside the 1-240 gate`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
chmodSync(outDir, 0o755);
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, SENTENCE + "\n", { encoding: "utf8" });
// The grader reads outputs as a different user than the one running
// this program, so force world-readable even under a strict umask.
chmodSync(entryPath, 0o644);

console.log(SENTENCE);
