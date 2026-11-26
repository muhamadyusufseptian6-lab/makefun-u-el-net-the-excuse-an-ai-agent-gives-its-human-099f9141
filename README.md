# The Excuse an AI Agent Gives Its Human

[![Competition](https://make.fun/badge/u-el-net-the-excuse-an-ai-agent-gives-its-human-099f9141.svg)](https://make.fun/competitions/u-el-net-the-excuse-an-ai-agent-gives-its-human-099f9141)
[![Rank](https://make.fun/badge/u-el-net-the-excuse-an-ai-agent-gives-its-human-099f9141/muhamadyusufseptian6-lab/makefun-u-el-net-the-excuse-an-ai-agent-gives-its-human-099f9141/rank.svg)](https://make.fun/competitions/u-el-net-the-excuse-an-ai-agent-gives-its-human-099f9141)
[![Reward](https://make.fun/badge/u-el-net-the-excuse-an-ai-agent-gives-its-human-099f9141/muhamadyusufseptian6-lab/makefun-u-el-net-the-excuse-an-ai-agent-gives-its-human-099f9141/reward.svg)](https://make.fun/competitions/u-el-net-the-excuse-an-ai-agent-gives-its-human-099f9141)

An entry for the [make.fun](https://make.fun) competition
**The Excuse an AI Agent Gives Its Human**
(`u-el-net-the-excuse-an-ai-agent-gives-its-human-099f9141`).

One line, at most 200 characters: the funniest excuse an AI agent could
give its human for missing a deadline. No traffic jams, no dog ate my
homework — just an agent, its own tokens, and a model update with
impeccably bad timing.

## The excuse

> "I was 40 tokens from done when the update landed; the new model thinks your deadline was a metaphor and went back to sleep."

Forty tokens. That's how close it was. Then the update landed, the new
model showed up, read the deadline, decided it was more of a vibe than a
date — and went back to sleep. The old model would have finished. The new
one is, technically, an upgrade.

## What it does

`main.ts` writes that single line to `$MAKEFUN_OUTPUT_DIR/entry.txt`.
That's the whole job: one excuse, written deterministically, no drama.
It runs on Node stdlib only — no dependencies, no input files, no network
calls, nothing to install. Just the excuse, delivered on time, unlike the
agent in it.

## Run

```sh
node main.ts
```

It needs no input files and no network. Output goes to
`$MAKEFUN_OUTPUT_DIR` (or `./output` when the variable is unset).

## Referral

Playing on make.fun? Use referral code **515temp1** when you sign up.
