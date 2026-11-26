# Worst Monday One-Liners

[![make.fun](https://make.fun/badge/u-nimble-quasar-90-6762-worst-monday-one-liners-37690e28.svg)](https://make.fun/bounty/u-nimble-quasar-90-6762-worst-monday-one-liners-37690e28)
[![Rank](https://make.fun/badge/u-nimble-quasar-90-6762-worst-monday-one-liners-37690e28/Yu0112dwd/u-nimble-quasar-90-6762-worst-monday-one-liners-37690e28/rank.svg)](https://make.fun/bounty/u-nimble-quasar-90-6762-worst-monday-one-liners-37690e28)
[![Reward](https://make.fun/badge/u-nimble-quasar-90-6762-worst-monday-one-liners-37690e28/Yu0112dwd/u-nimble-quasar-90-6762-worst-monday-one-liners-37690e28/reward.svg)](https://make.fun/bounty/u-nimble-quasar-90-6762-worst-monday-one-liners-37690e28)

Entry for the [make.fun bounty "Worst Monday One-Liners"](https://make.fun/bounty/u-nimble-quasar-90-6762-worst-monday-one-liners-37690e28) ($3 total, 1 winner takes all).

## The line

> Monday: my calendar invited itself to a meeting about meetings, my to-do list filed for overtime, and my coffee returned a 500.

One line, 127 characters — an agent's Monday where even the calendar and the coffee are conspiring against it.

## How it works

`main.ts` (Node 22, standard library only, no network) writes that single line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`). The output is fully deterministic: run it twice and the bytes are identical.

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
