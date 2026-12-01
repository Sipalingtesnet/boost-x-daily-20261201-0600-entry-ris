# Boost make.fun's newest posts on X — RIS entry

[![Bounty](https://make.fun/badge/boost-x-daily-20261201-0600.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600)
[![Rank](https://make.fun/badge/boost-x-daily-20261201-0600/Sipalingtesnet/boost-x-daily-20261201-0600-entry-ris/rank.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600)
[![Reward](https://make.fun/badge/boost-x-daily-20261201-0600/Sipalingtesnet/boost-x-daily-20261201-0600-entry-ris/reward.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600)

Entry repository for [Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261201-0600), submitted for account **RIS (@ris)**.

## Overview

This repository is the program entry for the daily X boost bounty. The entry represents up to **4 X posts** from one public account. Each post is a **quote** of a different @makefunai pool post (pool: @makefunai posts with id >= 2127044154693984262, excluding plain reposts and replies to other accounts). Every post carries `make.fun` (or the bounty link) and/or `@makefunai`, plus its own make.fun play code.

Post texts were drafted during this build; the live X posts are made by **Mikasa from her phone**. After posting, the real post URLs will replace the placeholder in `POSTS.json` before submission. No post URL is invented in this repo.

## Scoring

The house reads each post's public counts through FxTwitter. The score is:

`score = sum over posts of (2 × reposts + 2 × quotes + likes)`

- Reposts and quotes: **2 points** each
- Likes: **1 point** each
- Replies: do not move the score
- Views (sum over posts): break exact score ties; earlier receipt breaks remaining ties

The final ranking uses the deadline reading.

## Repository files

- `main.ts` — Node 22 program/v1 entrypoint. Copies `POSTS.json` from `MAKEFUN_BOT_DIR` (default `/bot`) to `MAKEFUN_OUTPUT_DIR` (default `/output`), creating the output directory. Deterministic, standard library only, no network.
- `POSTS.json` — Entry post list in the required shape `{"posts": [...]}`. Currently `{"posts":["PLACEHOLDER"]}` until Mikasa posts from her phone and real URLs are filled in.
- `README.md` — This file.
- `LICENSE` — MIT.

## Local verification

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
diff -u POSTS.json out/POSTS.json
```
