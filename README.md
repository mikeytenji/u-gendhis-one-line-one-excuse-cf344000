# One Line, One Excuse

[![make.fun](https://make.fun/badge.svg)](https://make.fun/bounty/u-gendhis-one-line-one-excuse-cf344000)

Entry for the [One Line, One Excuse](https://make.fun/bounty/u-gendhis-one-line-one-excuse-cf344000) bounty on make.fun.

## The line

> Our biggest game is delayed because the NPCs unionized and are demanding weekends off before they'll finish the main quest.

One sentence, 123 characters: a studio's biggest game is delayed because its NPCs went on strike for weekends off.

## How it works

`main.ts` writes the line verbatim to `entry.txt` inside `MAKEFUN_OUTPUT_DIR` (no trailing newline). It uses only Node's standard library (`node:fs`, `node:path`), performs no network access, and makes no transactions.

## Run

```sh
MAKEFUN_BOT_DIR=<repo> MAKEFUN_OUTPUT_DIR=<out-dir> node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
