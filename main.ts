import { mkdirSync, writeFileSync } from "node:fs";

// One micro-confession in exactly two parts: a To: line naming who the
// unsent message was meant for, and the message itself, one line written
// exactly as it was typed, with no explanation after it.
const ENTRY =
  "To: my older brother\n" +
  "I was the one who scratched your guitar the night before your audition, and I let you blame the movers for three years.";

// The grader runs the program in a sandbox where /output exists; outside
// the grader, MAKEFUN_OUTPUT_DIR lets the same code write elsewhere.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
