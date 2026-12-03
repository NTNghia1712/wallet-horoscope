// Entry for make.fun "Wallet Horoscopes for Next Week": writes one horoscope line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const HOROSCOPE =
  "Next week your wallet meets a tall dark stranger named Gas Fee. He charges $40 to move your last $12.";

// The gate takes 1 to 140 characters of UTF-8 text; the brief caps it at 20 words.
const words = HOROSCOPE.trim().split(/\s+/).length;
if (HOROSCOPE.trim().length === 0 || [...HOROSCOPE].length > 140 || words > 20) {
  throw new Error(`horoscope breaks the gate: ${[...HOROSCOPE].length} chars, ${words} words`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", HOROSCOPE, "utf8");
