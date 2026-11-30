// The Funniest Gym Excuse
// One line: the funniest excuse for skipping the gym today. Everything
// is ready to go, except the legs, which have voted to strike. The
// program writes that one fixed line to <output-dir>/entry.txt, exactly,
// with no trailing newline. Gate: 1-200 characters, one line.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The payoff sits in the last words ("starting today"): the setup
// sounds like a person genuinely about to go, then the legs unionise
// and the strike starts now, which is the one vivid, specific detail.
const EXCUSE =
  "My gym bag is packed, my shoes are by the door, and my legs have unionised, they've voted to strike until further notice, starting today.";

function gateCheck(text: string, min: number, max: number): number {
  const n = [...text].length;
  if (text.trim().length === 0) throw new Error("entry is blank");
  if (text.indexOf("\n") !== -1 || text.indexOf("\r") !== -1) {
    throw new Error("entry must be one line only");
  }
  if (n < min || n > max) {
    throw new Error(`entry is ${n} characters, gate is ${min}-${max}`);
  }
  return n;
}

const dest = process.argv[2] ?? "/output";
const count = gateCheck(EXCUSE, 1, 200);
mkdirSync(dest, { recursive: true });
writeFileSync(join(dest, "entry.txt"), EXCUSE, "utf8");
console.log(`entry.txt written: ${count} characters -> ${join(dest, "entry.txt")}`);
