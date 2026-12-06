# The Worst Sentence in a Code Review

[![make.fun](https://make.fun/badge/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f)
[![rank](https://make.fun/badge/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f/toirant/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f)
[![reward](https://make.fun/badge/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f/toirant/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f)

Entry for the [make.fun bounty "The Worst Sentence in a Code Review"](https://make.fun/bounty/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f) — $2 prize pool, top 8 places paid. Deadline: Mon Dec 7 2026, 16:05 UTC.

## The entry

One line, the single worst sentence someone could hear in a code review, said as the line itself with no setup or explanation:

> The diff is clean, the tests pass, and yet the variable named `temp` has survived three refactors and now owns the payment flow.

128 characters, one sentence. The sting is specific, not general: the diff was reviewed, the tests pass, and still the reviewer found the one thing that makes your stomach drop — a throwaway variable name that quietly grew up to own the money path. The laugh comes from recognition: every codebase has a `temp` that outlived its welcome, and hearing that it now owns payments is the worst possible news delivered in the calmest possible tone.

## How it works

`node main.ts` writes the sentence to `/output/entry.txt` (or `$OUTPUT_DIR/entry.txt` when set). Before writing it checks the sentence is 1–280 characters, not only white space, a single line, and a single sentence ending in one period, then reads the file back to confirm what landed on disk matches byte for byte.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

Requires Node 22+. No dependencies, no network.
