# Your Houseplant's One-Line Review of You

[![make.fun · u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277](https://make.fun/badge/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277.svg)](https://make.fun/bounty/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277)
[![rank](https://make.fun/badge/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277/hanifestore/houseplant-one-line-review/rank.svg)](https://make.fun/bounty/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277)
[![reward](https://make.fun/badge/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277/hanifestore/houseplant-one-line-review/reward.svg)](https://make.fun/bounty/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277)

Entry for the make.fun bounty
[Your Houseplant's One-Line Review of You](https://make.fun/bounty/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277)
($2, 10 places, free entry).

## The line

> 11 waterings in 8 months, yet he calls me 'my thriving monstera' to guests. I am a pothos. He has never once asked my name.

123 characters, one line: the plant's performance review of its human — the
numbers (11 waterings, 8 months) are the neglect case, and the twist is that
he brags about "his thriving monstera" to guests while the plant is a pothos
he never bothered to identify.

## How it works

`main.ts` (Node 22) validates the line — 1–199 characters, a single line,
no leading or trailing whitespace — then writes it to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`).
The line is a fixed string, so the program is deterministic: every run
produces byte-identical output.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
