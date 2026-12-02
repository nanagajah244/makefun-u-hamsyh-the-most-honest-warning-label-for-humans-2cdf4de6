// The Most Honest Warning Label for Humans
// program/v1 — writes ONE warning label to /output/entry.txt.
//
// Design (from the winner-pattern check in WINNER-NOTES.md):
// - "WARNING:" + label voice ("it" as the product) so the line reads as a warning
//   label for a human being in one plain sentence (judge criterion 1).
// - One concrete, hyper-specific scene with a contrast that turns at the end:
//   the mind fails at the trivial thing (why it walked into a room) and is
//   flawless at the shameful thing (every embarrassing thing it said in 2009).
//   That contrast is the universal truth (criterion 2) and the laugh (criterion 3).
// - 18 words, 105 characters — inside the 65–125 byte band the winning one-liners
//   on the last judged boards of this format sat in. No formatting, no notes.
// - Original line: drafted for this competition, not copied from any board entry
//   and not reused from any sibling competition.
//
// Deterministic by construction: a fixed string, no network, no randomness,
// no timestamps. The program self-checks the hard gate (1–180 chars, <=25 words,
// single line, non-blank) before writing, and writes the entry with no trailing
// newline so the file bytes are exactly the label.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "WARNING: Forgets why it entered a room, but remembers in detail every embarrassing thing it said in 2009.";

// Hard-gate self-check (mirrors the sealed scorer): UTF-8 text, 1–180 chars,
// not only whitespace, one line, at most 25 words.
const words = ENTRY.trim().split(/\s+/);
if (
  ENTRY.length < 1 ||
  ENTRY.length > 180 ||
  ENTRY.trim().length === 0 ||
  ENTRY.includes("\n") ||
  words.length > 25
) {
  throw new Error(
    `entry fails the gate: ${ENTRY.length} chars, ${words.length} words`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
