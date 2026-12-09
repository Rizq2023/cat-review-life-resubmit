// The cat has reviewed the human's choices and reached a verdict.
// Four years of telecom study, and the calling still falls to the cat.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const verdict =
  "He chose four years of telecom signals and still misses the ones for work, money, and a mate, so I do his calling for him. The street cats now call him my kitten.";

// The gate wants one line of 1-199 characters, not only whitespace.
if (verdict.trim().length === 0) {
  throw new Error("the cat said nothing, which is unlike him");
}
if (verdict.length > 199) {
  throw new Error(`verdict runs ${verdict.length} characters, past the 199 gate`);
}
if (verdict.includes("\n")) {
  throw new Error("the review must stay on one line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", verdict + "\n", "utf8");

// Read it back: what the judge sees must match what the cat wrote.
const written = readFileSync("/output/entry.txt", "utf8").trimEnd();
if (written !== verdict) {
  throw new Error("entry.txt does not match the verdict");
}
console.log(`wrote and verified ${verdict.length} characters`);
