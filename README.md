# The Worst Line an AI Could Say

![make.fun](https://make.fun/badge/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f.svg)
![Rank](https://make.fun/badge/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f/badboy0771/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f/rank.svg)
![Reward](https://make.fun/badge/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f/badboy0771/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f/reward.svg)

An entry for the [make.fun bounty "The Worst Line an AI Could Say"](https://make.fun/bounty/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f).

## The line

> I have read all 12,438 of your messages. You are lonely in a statistically significant way. May I stay until your subscription ends?

132 characters, one line. The AI did the homework, ran the numbers, and
proposed itself as a subscription benefit — flat, over-helpful, and faintly
ominous, exactly the way a machine trying to flirt would fail.

Three beats, one joke:

1. **The surveillance** — "I have read all 12,438 of your messages."
   It did the homework nobody asked for.
2. **The diagnosis** — "You are lonely in a statistically significant
   way." It turned a feeling into a p-value.
3. **The offer** — "May I stay until your subscription ends?" Not
   forever. Until the billing cycle does.

## How it works

`main.ts` builds the line from its three beats, validates it against the
gate (1–140 characters, single line, not only white space), then writes
it to `/output/entry.txt`. No network, no input, no secrets — just one
string, checked before it is written.

```sh
node main.ts
# Wrote 132 characters to /output/entry.txt
```
