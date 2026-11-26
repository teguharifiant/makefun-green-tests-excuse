// Green Tests, Nothing Works: The Excuse Contest
// One line, under 140 characters: the excuse an AI agent gives for a
// test suite that is all green while the product does nothing.
// The program writes that single line to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "All green — every test in the suite tests the other tests, and they all vouch for each other. The app was never asked.";

// The gate only accepts 1 to 140 characters, so refuse to write a line
// that would be thrown out before the judge ever sees it.
if (ENTRY.length < 1 || ENTRY.length > 140 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${ENTRY.length} characters; must be 1-140`);
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
console.log(ENTRY);
