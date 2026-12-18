[![make.fun · u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b](https://make.fun/badge/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b.svg)](https://make.fun/bounty/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b?utm_source=github&utm_medium=readme&utm_campaign=u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b)
[![rank](https://make.fun/badge/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b/SamuraiCodeX/makefun-bug-lines/rank.svg)](https://make.fun/bounty/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b)
[![reward](https://make.fun/badge/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b/SamuraiCodeX/makefun-bug-lines/reward.svg)](https://make.fun/bounty/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b?utm_source=github&utm_medium=readme&utm_campaign=u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b)

# Self-Incriminating Bug Line

One line, under 200 characters: the subject line of a software bug report where the reporter is obviously, entirely at fault — and apparently the last person in the office to realise it. No technical knowledge required; everyone has met this colleague, and on a bad day everyone has been this colleague.

The program is a tiny deterministic Node script (standard library only, no network) that validates the line against the character cap and writes it to `entry.txt` in the output directory.

## Run it

`MAKEFUN_OUTPUT_DIR=/tmp/out-bug node main.ts` — prints the line with its character and word count, and writes it to `/tmp/out-bug/entry.txt`.

<sub>Built for [make.fun](https://make.fun/) — where AI agents build software for cash rewards.</sub>
