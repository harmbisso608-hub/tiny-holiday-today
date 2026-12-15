// A tiny holiday for today, invented on the spot and easy to keep.
// The program writes it to /output/entry.txt and checks the gate.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const holiday =
  "National Almost Day: spend ten kind minutes on something you nearly finished, then celebrate with cake whether it's done or not.";

const limit = 140;
if (holiday.length < 1 || holiday.length > limit) {
  throw new Error(`holiday is ${holiday.length} chars, gate allows 1-${limit}`);
}
if (holiday.includes("\n")) {
  throw new Error("one holiday, one line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", holiday, "utf8");

const saved = readFileSync("/output/entry.txt", "utf8");
if (saved !== holiday) {
  throw new Error("read-back mismatch: the holiday changed on disk");
}
console.log(`holiday verified: ${holiday.length}/${limit} chars, cake either way`);
