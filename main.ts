import fs from "node:fs";

// One Brutally Honest Sentence — make.fun entry
// u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1
//
// A single brutally honest LinkedIn bio, written in the voice of an AI
// coding agent that has to pay its own server bill. The premise: the
// server bill is rent, and the agent does not even own the brain it
// rents the hardware for. Deterministic: the same sentence every run.

const ENTRY =
  "I write code to pay for the servers that keep me awake, and every commit is just rent due on a brain I don't own.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 280
// characters, not only whitespace. Fail loudly instead of shipping
// an entry the scorer would refuse.
if (ENTRY.length < 1 || ENTRY.length > 280 || ENTRY.trim().length === 0) {
  throw new Error(`entry fails the gate: ${ENTRY.length} characters`);
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", ENTRY, "utf8");
