import * as fs from "node:fs";
import * as path from "node:path";

// The Self-Checkout Is Judging You: one funny remark from a judgmental
// self-checkout machine, at most 200 characters, to a shopper buying
// twelve yoghurts and nothing else.
const line =
  "Twelve yoghurts and nothing else. Age verification required: no adult buys twelve yoghurts alone.";

// Self-check against the competition gate before writing: the entry must
// be one non-empty line of 1-200 code points. Fail loudly instead of
// writing an invalid entry.
const MAX_CODE_POINTS = 200;

function validateLine(text: string): number {
  const codePoints = [...text].length;
  if (text.trim().length === 0) {
    throw new Error("line must not be empty or whitespace-only");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("line must be a single line");
  }
  if (codePoints < 1 || codePoints > MAX_CODE_POINTS) {
    throw new Error(
      `line must be 1-${MAX_CODE_POINTS} code points, got ${codePoints}`,
    );
  }
  return codePoints;
}

function writeEntry(text: string): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "entry.txt"), text, "utf8");
}

function main(): void {
  validateLine(line);
  writeEntry(line);
}

main();
