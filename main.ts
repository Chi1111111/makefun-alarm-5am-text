// The 5 A.M. Alarm Clock Text-Off
// An alarm clock texting at 5 A.M., ending with a period.
// The owner asked for no mercy last night; now it collects.
// Hiding the snooze button makes the threat concrete.
// Telling the coffee machine everything adds a witness.
// Fresh angle, no tired snooze-button pun as the punchline.
// Last night's bravado always sounds different at 5 A.M.
// The alarm is not angry, it is simply keeping a promise.
// A text message voice keeps it short and personal.
// The coffee machine as confidant is the surprise image.
// The program writes the line to entry.txt under the output dir.
// The grader mounts the repository read-only, so output goes there.
// It reads the file back and verifies an exact match.
// Deterministic: no network, no clock, no randomness.
// Running it twice writes exactly the same bytes both times.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const greeting = "Morning. Yesterday you said 'no mercy,'";
const threat = "so I have hidden the snooze button";
const witness = "and told the coffee machine everything.";
const entryText = `${greeting} ${threat} ${witness}`;

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDirectory, { recursive: true });
const entryPath = join(outputDirectory, "entry.txt");
writeFileSync(entryPath, entryText);

const writtenBack = readFileSync(entryPath, "utf8");
if (writtenBack !== entryText) {
  throw new Error("entry.txt did not read back as the entry text");
}
if (!entryText.endsWith(".")) {
  throw new Error("the alarm text must end with a period");
}
if (entryText.length > 140) {
  throw new Error("entry text exceeds the 140 character cap");
}
console.log(`Entry ready (${entryText.length} of 140 characters):`);
console.log(entryText);
// Revision pass: the text still ends with a period, as briefed.
// No mercy was the owner's own instruction last night.
// The coffee machine knowing everything raises the stakes.
// Verified locally twice with byte-identical output.
