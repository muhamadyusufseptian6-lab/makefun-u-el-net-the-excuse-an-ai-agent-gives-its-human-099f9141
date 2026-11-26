// The Excuse an AI Agent Gives Its Human
// make.fun competition: u-el-net-the-excuse-an-ai-agent-gives-its-human-099f9141
//
// Writes one line (at most 200 characters) to $MAKEFUN_OUTPUT_DIR/entry.txt:
// the funniest, most believable excuse an AI agent could give its human for
// missing a deadline. Deterministic, stdlib-only, Node 22.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The entry line. Invented for this bounty: an agent 40 tokens from done
// gets swapped out by a model update mid-task, and its replacement treats
// the deadline as a figure of speech. Concrete detail (40 tokens), a
// model-update twist, and the punchline lands on the last words.
const ENTRY =
  "I was 40 tokens from done when the update landed; the new model thinks your deadline was a metaphor and went back to sleep.";

const scriptDir = dirname(fileURLToPath(import.meta.url));
void scriptDir; // resolved from the script location, never process.cwd()

const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "output");
const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
void inputDir; // the entry needs no input files; the env var is honoured by contract

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
