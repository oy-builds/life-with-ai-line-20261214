import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One original line: the weekly chat-clear, and its Monday-morning cost.
const line =
  "I clear our chat every week to hide my dumbest questions, then spend Monday re-teaching my AI who I am, like an ex with amnesia.";

if (line.trim().length === 0 || line.length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${line.length}`);
}

const out = "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line, "utf8");
console.log(`${line.length} characters`);
