// Make the Judge Laugh in One Line — entry program.
// Writes one original funny line (95 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "My bank called to say I'm overdrawn. I told them to stop calling me poor in such a formal tone.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
