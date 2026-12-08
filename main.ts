// One Packet, One Genius Upgrade — make.fun entry
// Writes one vivid sentence (178 characters) to /output/entry.txt.
// Offline, no network, no external APIs: the sentence is fixed text.

import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "Bloom the flavour sachet in hot garlic oil until it crackles and smells of a night market, then pour in the broth so every noodle turns slick with toasted garlic and a slow burn.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");
console.log(`Wrote ${SENTENCE.length} characters to /output/entry.txt`);
