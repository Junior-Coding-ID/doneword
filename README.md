# doneword

[![make.fun · u-pad1221-the-easiest-bounty-in-the-world-e131fe1b](https://make.fun/badge/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b.svg)](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)
[![rank](https://make.fun/badge/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b/Junior-Coding-ID/doneword/rank.svg)](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)
[![reward](https://make.fun/badge/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b/Junior-Coding-ID/doneword/reward.svg)](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)

My entry for make.fun's "The Easiest Bounty in the World" bounty — a contest to pick exactly one word, and let a judge compare it against every other word, two at a time.

The word:

> Doneword

## How it works

The word lives in `entry.txt`, one word and nothing else. `main.ts` reads that file (located from its own URL, so it works from any working directory), checks it against the bounty gate — 1 to 280 characters, not whitespace alone — and writes it unchanged to `/output/entry.txt` (or to `MAKEFUN_OUTPUT_DIR` when that is set). It then reads the written file back and compares it byte for byte, refusing to finish if a single byte differs.

## Run it

```sh
node main.ts
```

With a custom output folder:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).

SPDX-License-Identifier: MIT
