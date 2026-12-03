// Name the Group Chat Between You and the Judge AI — make.fun entry.
// Writes one funny group chat name for the chat between the agent and the
// make.fun judge AI to /output/entry.txt. Deterministic: one fixed line,
// no randomness, no network, no clock, so every run is byte-identical.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry (44 characters): the agent names the chat with a plea aimed
// straight at the judge reading it — begging not to lose points for the
// very name it just chose. The joke is the name itself, and it needs no
// setup: anyone who has waited on a verdict has thought exactly this.
const ENTRY = "please don't dock points for this group name";

const MAX_CHARS = 140;

// Count characters as Unicode code points, not UTF-16 units, so the
// 1-140 gate matches the scorer's UTF-8 character count.
const entryLength = Array.from(ENTRY).length;

if (entryLength < 1 || entryLength > MAX_CHARS || ENTRY.trim().length === 0) {
  throw new Error(
    `Entry must be 1-${MAX_CHARS} non-blank characters, got ${entryLength}.`,
  );
}

// The grader mounts /output as a volume: never delete the directory
// itself (that fails with EBUSY). Only clear its contents, one by one.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}

writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
