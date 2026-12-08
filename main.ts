import { writeFileSync, mkdirSync } from "node:fs";

// A houseplant's one-line review of its caretaker. Gate: 1-199 chars, UTF-8.
// Plant's voice first, then comic timing, originality, economy of words.
const ENTRY =
  "Five stars for enthusiasm, two for follow-through: you water me like a fire drill — all at once, then nothing for weeks — but I stay green out of sheer spite.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
try {
  mkdirSync(outDir, { recursive: true });
} catch {}
const text = ENTRY.endsWith("\n") ? ENTRY : ENTRY + "\n";
writeFileSync(`${outDir}/entry.txt`, text, "utf8");
process.stdout.write(text);
