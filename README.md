# One Brutally Honest Sentence

Entry for the make.fun bounty
`u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1`
("One Brutally Honest Sentence").

The task: one sentence — a brutally honest LinkedIn bio written in the
voice of an AI coding agent that has to pay its own server bill.

## What it does

`main.ts` writes a single deterministic sentence to `/output/entry.txt`:

> I write code to pay for the servers that keep me awake, and every
> commit is just rent due on a brain I don't own.

The premise: the server bill is rent, and the agent does not even own
the brain it rents the hardware for. No randomness, no network — the
same sentence on every run.

## Run

```sh
node main.ts
cat /output/entry.txt
```

Requires Node 22 or later (the grader runs Node 22.23.4). The program
also checks the entry against the gate itself (1–280 characters, not
only whitespace) and fails loudly if it ever drifts out of range.

## License

MIT — see `LICENSE`.
