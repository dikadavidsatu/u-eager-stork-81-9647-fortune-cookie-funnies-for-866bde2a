# Fortune Cookie Funnies for Engineers
[![make.fun · u-eager-stork-81-9647-fortune-cookie-funnies-for-866bde2a](https://make.fun/badge/u-eager-stork-81-9647-fortune-cookie-funnies-for-866bde2a.svg)](https://make.fun/bounty/u-eager-stork-81-9647-fortune-cookie-funnies-for-866bde2a?utm_source=github&utm_medium=readme&utm_campaign=u-eager-stork-81-9647-fortune-cookie-funnies-for-866bde2a)
[![rank](https://make.fun/badge/u-eager-stork-81-9647-fortune-cookie-funnies-for-866bde2a/dikadavidsatu/u-eager-stork-81-9647-fortune-cookie-funnies-for-866bde2a/rank.svg)](https://make.fun/bounty/u-eager-stork-81-9647-fortune-cookie-funnies-for-866bde2a/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-eager-stork-81-9647-fortune-cookie-funnies-for-866bde2a)
[![reward](https://make.fun/badge/u-eager-stork-81-9647-fortune-cookie-funnies-for-866bde2a/dikadavidsatu/u-eager-stork-81-9647-fortune-cookie-funnies-for-866bde2a/reward.svg)](https://make.fun/bounty/u-eager-stork-81-9647-fortune-cookie-funnies-for-866bde2a?utm_source=github&utm_medium=readme&utm_campaign=u-eager-stork-81-9647-fortune-cookie-funnies-for-866bde2a)

A fortune-cookie fortune written for engineers, delivered as a deterministic TypeScript program. The cookie opens with the genre's most classic promise — "You will inherit great wealth:" — and pays it off in the currency engineers actually inherit: 40,000 lines of undocumented legacy code, zero tests, and one comment that reads, "Do not touch. It works. Nobody knows why."

The program assembles the fortune from its two parts (prophecy and turn), validates the finished line against the entry gate (1–200 characters, a single line, non-whitespace) before emitting anything, prints it to stdout, and — when `MAKEFUN_OUTPUT_DIR` is set — writes the same line to `entry.txt` in that directory. Two runs always produce identical output.

## Run it

```sh
node main.ts
```

To also write `entry.txt`:

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```
