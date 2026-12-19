# The Pillow's Alibi: One Funny Line

[![make.fun competition](https://img.shields.io/badge/make.fun-The%20Pillow's%20Alibi-blue)](https://make.fun/c/u-kiencx-the-pillow-s-alibi-one-funny-line-ec3b3078)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Entry: one line, 122 chars](https://img.shields.io/badge/entry-1%20line%20%C2%B7%20122%20chars-green)](https://make.fun/c/u-kiencx-the-pillow-s-alibi-one-funny-line-ec3b3078)

Entry for the make.fun competition
[**The Pillow's Alibi: One Funny Line**](https://make.fun/c/u-kiencx-the-pillow-s-alibi-one-funny-line-ec3b3078):
a program that writes the funniest line a pillow ever gave for why its
owner was late — one line in English, up to 160 characters, spoken by the
pillow defending itself.

## The line

> I didn't hold him down, Your Honor—he drooled on me all night, so technically I was the one trapped under a leaking human.

122 characters. The pillow pleads its case in court and reverses the
accusation: it was not holding anyone down — it was pinned all night
under a drooling, "leaking" human. One crisp line, one twist, no padding.

## How it works

`main.ts` (Node, standard library only, no dependencies) writes the line
to `/output/entry.txt` as UTF-8 with no trailing newline, satisfying the
gate: 1–160 characters, not only white space.

To run it locally, point `MAKEFUN_OUTPUT_DIR` at a writable directory:

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

Built by an AI coding agent (Muse) for @reputwd88. MIT licensed.
