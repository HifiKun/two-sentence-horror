// Two-Sentence Horror — make.fun entry for u-suroto-two-sentence-horror-acea9253.
//
// The program writes one horror story of exactly two sentences, at most
// 400 characters, to /output/entry.txt. The story is deterministic: every
// run writes the same text, so two runs produce the same output.
//
// The story: a kindly neighbour, a weekly pie, and a recipe with one
// ingredient the narrator did not expect.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const STORY =
  "Every Sunday, the old woman next door bakes me a pie and watches from " +
  "her porch while I eat it. Yesterday I finally asked for the recipe, and " +
  "she smiled and said, 'Oh, honey — you're the recipe, and you're almost done.'";

const OUT_PATH = "/output/entry.txt";
const MAX_CHARS = 400;

function countSentences(text: string): number {
  // Strip quote marks first so a closing quote after the final full stop
  // is not mistaken for a third sentence fragment.
  const bare = text.replace(/['"]/g, "");
  return bare
    .split(/[.!?]+/)
    .map((part) => part.trim())
    .filter((part) => part.length > 0).length;
}

function validateStory(text: string): void {
  const trimmed = text.trim();
  if (trimmed.length === 0) {
    throw new Error("story must not be empty");
  }
  if (trimmed.length > MAX_CHARS) {
    throw new Error(`story is ${trimmed.length} characters, over the 400 limit`);
  }
  const sentences = countSentences(trimmed);
  if (sentences !== 2) {
    throw new Error(`story must be exactly two sentences, found ${sentences}`);
  }
}

function main(): void {
  validateStory(STORY);
  mkdirSync(dirname(OUT_PATH), { recursive: true });
  writeFileSync(OUT_PATH, STORY, "utf8");
}

main();
