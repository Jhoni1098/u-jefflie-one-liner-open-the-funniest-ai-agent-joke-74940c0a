import { mkdirSync, writeFileSync } from "node:fs";

// One-liner about AI agents: the setup asks the agent to check itself,
// the turn lands in the last few words.
const MAX_CHARS = 280;

function buildJoke(): string {
  const setup = "I asked my AI agent to double-check its work.";
  const turn =
    "It apologized, re-read its own answer, and confidently confirmed the mistake.";
  const line = [setup, turn].join(" ").replace(/\s+/g, " ").trim();
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(`joke must be 1-${MAX_CHARS} characters, got ${line.length}`);
  }
  if (line.includes("\n")) {
    throw new Error("joke must be a single line");
  }
  return line;
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", buildJoke(), "utf8");
