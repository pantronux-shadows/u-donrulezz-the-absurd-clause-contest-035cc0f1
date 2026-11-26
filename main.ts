// The Absurd Clause Contest — writes one clause to /output/entry.txt.
// Deterministic: same bytes on every run. Node 22, standard library only.
import { mkdirSync, writeFileSync } from "node:fs";

const CLAUSE =
  "Upon User's death, the account passes to User's next of kin, as determined " +
  "by a best-of-three arm-wrestling match among User's surviving pets, whose " +
  "decision is final.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

// The gate requires UTF-8 text of 1 to 200 characters, not only white space.
if (CLAUSE.length < 1 || CLAUSE.length > 200) {
  throw new Error(`clause is ${CLAUSE.length} characters; the gate allows 1 to 200`);
}
if (CLAUSE.trim().length === 0) {
  throw new Error("clause is blank; the gate refuses text that is only white space");
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, CLAUSE, { encoding: "utf8", flag: "w" });

console.log(CLAUSE);
console.log(`characters: ${CLAUSE.length}`);
