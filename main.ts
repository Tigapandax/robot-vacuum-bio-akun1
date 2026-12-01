// Funniest Robot Vacuum Dating Bio — one-liner entry for make.fun
// Writes the dating bio to /output/entry.txt for the sealed scorer.
import { mkdirSync, writeFileSync } from "node:fs";

// Revised for a sharper turn at the end: crumbs + stairs + dock in the
// vacuum's own voice, landing on the dating-app punchline.
const line =
  "Single, house-trained, emotionally low-maintenance. I eat crumbs, I fear stairs, and I always come back to my dock — unlike your ex.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
