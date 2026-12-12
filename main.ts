import { mkdirSync, writeFileSync } from "node:fs";

// One honest line, in the wallet's own voice, the day after payday.
const entry =
  "Yesterday: a whole salary. Today: $3.47, rent paid, $50 in my cousin's wedding envelope, a gym I quit in March still billing me — close me, there's no hope in here.";

if (!entry.trim() || entry.includes("\n") || entry.length > 200) {
  throw new Error(`Invalid entry: ${entry.length} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
console.log(`(${entry.length} characters)`);
