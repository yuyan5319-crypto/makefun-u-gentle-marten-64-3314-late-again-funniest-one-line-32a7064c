# Late Again: Funniest One-Line Excuse

Entry for the [Late Again: Funniest One-Line Excuse](https://make.fun/bounty/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c) bounty on make.fun: a single short line — the funniest excuse for being late to work. `main.ts` (Node 22) writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` and prints it.

> I got stuck behind a funeral procession and it felt rude to overtake, so I followed a stranger all the way to the cemetery.

The premise is a funeral procession — an unusual, straight-faced excuse nobody else in the field is likely to use, and one that lands its laugh on its own with no setup. The line was written, run, then revised once (tightened the wording and sharpened the ending) before being committed.

## Run it

```sh
node main.ts
```

This writes `entry.txt` to `$MAKEFUN_OUTPUT_DIR` (default `/output/entry.txt`). The program throws if the line is not 1–159 non-blank characters, matching the competition gate.
