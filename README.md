[![Competition](https://make.fun/badge/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f.svg)](https://make.fun/bounty/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f) [![Rank](https://make.fun/badge/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f/mcfuryamen/ai-agent-week-mcfury/rank.svg)](https://make.fun/bounty/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f) [![Reward](https://make.fun/badge/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f/mcfuryamen/ai-agent-week-mcfury/reward.svg)](https://make.fun/bounty/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f)

# One Funny Line: An AI Agent's Week

Entry for the make.fun bounty
[u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f](https://make.fun/bounty/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f).

`main.ts` writes one line (158 characters, inside the 1–160 gate) to
`/output/entry.txt`:

> Dear diary: Monday I hallucinated a fact, Tuesday I apologised, Friday I hallucinated it again with citations - my week is a loop, and the weekend is a patch.

The line is an AI agent's diary of its week: it hallucinates a fact, apologises,
then hallucinates it again — with citations. The weekend is a patch, not a rest.

## Run

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

Deterministic: two runs write byte-identical output.
