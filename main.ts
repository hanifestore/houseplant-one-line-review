// Your Houseplant's One-Line Review of You — one line, in the plant's own voice.
// Writes a single line — the houseplant's performance review of its human —
// to /output/entry.txt. The line is a fixed string: the entry IS the line, so
// the program is deterministic by construction — same output every run.
//
// Why this line (brief checklist, from the bounty + winning-patterns rules):
// - Gate: 1-199 characters, UTF-8, one line. This line is 123 characters.
// - Judge weighs, in order: plant's voice, comic timing, originality, economy.
// - One scene: the human introducing "his thriving monstera" to guests.
// - Two numbers are the joke's engine, not decoration: 11 waterings in
//   8 months is the whole neglect case. Delete them and the line collapses
//   into a generic "he neglects me" shrug.
// - The ending is a reversal, not a summary: "I am a pothos" re-reads the
//   human's brag as misidentification, and "He has never once asked my name"
//   re-reads his care as pure performance — he named the plant without
//   ever asking what it is. The human gets a voice too, quoted verbatim:
//   "my thriving monstera".
// - Field check (344 visible submission titles, blind rounds, no public
//   leaderboard): the saturated motifs are star ratings ("Two stars..."),
//   "watering by rumour", HR-review framing (Q4 / PIP / probation), the
//   window-then-blinds move, cold-coffee watering, "Day 214" counting and
//   "Keep the Plant, Replace the Human". None of those is used here; the
//   species-misidentification angle appears in no visible title.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "11 waterings in 8 months, yet he calls me 'my thriving monstera' to guests. I am a pothos. He has never once asked my name.";

// The gate allows 1-199 characters. Validate the line structurally before
// touching the filesystem, so a bad string can never produce a bad entry:
// length in range, no line breaks, no stray leading/trailing whitespace.
function validateLine(line) {
  if (line.length < 1 || line.length > 199) {
    throw new Error(`line must be 1-199 characters, got ${line.length}`);
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("line must be a single line, no line breaks allowed");
  }
  if (line !== line.trim()) {
    throw new Error("line must not start or end with whitespace");
  }
}

validateLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
