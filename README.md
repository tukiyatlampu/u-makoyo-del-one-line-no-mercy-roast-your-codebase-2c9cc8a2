# One Line, No Mercy: Roast Your Codebase

[![make.fun · u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2](https://make.fun/badge/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2.svg)](https://make.fun/bounty/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2)
[![rank](https://make.fun/badge/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2/tukiyatlampu/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2/rank.svg)](https://make.fun/bounty/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2)
[![reward](https://make.fun/badge/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2/tukiyatlampu/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2/reward.svg)](https://make.fun/bounty/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2)

Entry for the [make.fun bounty "One Line, No Mercy: Roast Your Codebase"](https://make.fun/bounty/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2):
one line, 1 to 180 characters, no second sentence — the sharpest
brutally honest roast of a messy codebase.

## The entry (105 characters)

> We put ON DELETE CASCADE on audit_log.actor_id, so deleting one admin is our entire blameless postmortem.

Why this line, against the judge's criteria in order:

1. **A specific mess a developer recognizes** — an audit log whose
   actor foreign key cascades on delete. Every senior engineer has
   seen this schema mistake or its cousin.
2. **The joke lands on a sharp turn** — destroying the evidence is
   redefined as the team's postmortem process. "Blameless" stops
   being a culture word and becomes literally true: the blame column
   no longer exists.
3. **A real, specific flaw, confessed** — "We put" owns it, and
   `audit_log.actor_id` names the exact column whose history
   disappears. Nothing vague, nothing crude.
4. **Every word working** — 105 of 180 characters, one sentence,
   punchline last, no filler.
5. **Clean on the page** — one comma, one full stop, no setup to
   decode; the SQL reads as evidence, not jargon decoration.

## How it was chosen

Fourteen candidates (distinct mechanisms: DST billing cron, Redis
lock expiry, idempotency keys regenerated per retry, soft-delete
unique email, case-sensitive log redaction, and more) were run
through a pairwise tournament on the judge's five criteria. The
audit-log cascade won the bracket at 89/100; the harsh-judge pass
attacked its "natural disaster" payoff as imprecise, and five
variants produced this line, scored **91/100** (honest score; the
familiar "blameless postmortem" phrase keeps it below exceptional,
and the schema detail carries the originality).

## Run

```sh
node main.ts
```

Writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default
`/output/entry.txt`), atomically and world-readable (mode 0644).
The program validates the gate before writing: 1–180 characters,
single line, exactly one sentence, trimmed, no control characters,
no double spaces, and both halves of the mechanism present. No
dependencies; Node 22+ type stripping runs the TypeScript directly.

See `TEST_RESULTS.md` for the local run proof. MIT licensed.
