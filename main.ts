// Best One-Line Roast of AI Agents Wins — entry generator.
// Writes a single-sentence roast of overhyped AI agents to entry.txt
// inside the output directory make.fun provides.

import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

// The roast and its limits live in one config object, so the sentence,
// its character cap and the output name are easy to audit together.
const agentRoast = {
  // The target is the hype itself: a trillion-dollar revolution that
  // sells an intern who bills by the token and calls it autonomy.
  sentence:
    "The AI agent revolution is a $10 billion company selling you an intern who bills by the token, asks for a raise every week, and calls it autonomy.",
  fileName: "entry.txt",
  minChars: 1,
  maxChars: 160,
};

// Counts code points rather than UTF-16 units, matching how the sealed
// gate measures length for any non-ASCII characters.
function countChars(text: string): number {
  return [...text].length;
}

// A valid roast is non-blank, within the character cap, and exactly
// one sentence: no newline characters anywhere in the text.
function validate(text: string): boolean {
  if (countChars(text) < agentRoast.minChars) return false;
  if (countChars(text) > agentRoast.maxChars) return false;
  if (text.trim().length === 0) return false;
  if (text.includes("\n") || text.includes("\r")) return false;
  // A roast that needs a second line is just the hype talking again.
  return true;
}

async function buildRoast(): Promise<string> {
  const sentence = agentRoast.sentence;
  if (!validate(sentence)) {
    throw new Error("Entry failed validation: check length and sentence count");
  }
  return sentence;
}

async function main(): Promise<void> {
  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR ??
    process.env.OUTPUT_DIR ??
    "/output";
  const text = await buildRoast();
  await mkdir(outDir, { recursive: true });
  await writeFile(join(outDir, agentRoast.fileName), text, "utf8");
}

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
