// One Line, 2027 entry: writes one original prediction sentence.
// Gate: the output must be UTF-8 text of 1 to 200 characters, not only whitespace.
// The sentence below is a single sentence, well inside that length, with no trailing newline added.
// Determinism: the text is a fixed constant, so every run writes identical bytes.
// No network, no randomness, no input is read, and no other file is needed.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "Bitcoin hits $300,000 in 2027, and everyone who called it dead will buy back in and call it diversification.";

// The program always creates the output directory first, then writes the
// constant text exactly once, so a repeated run overwrites the same bytes.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
