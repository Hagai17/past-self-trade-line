# Strategy — "Your stop-loss is at $0.42 and the wick goes to $0.41…"

## The brief
One line of text (gate: 1–280 chars), a message addressed to the entrant's
past self just before a specific trade they regret. The judge weighs, in
order: (1) it is a message to the past self before a specific trade;
(2) it is the sharpest — the line that would most plausibly have stopped
the trade; (3) it is the funniest or most painfully true; (4) it is
specific about a real situation, number, or moment; (5) it delivers
everything in one line without explanation.

## What the winners-study playbook says
Winning judged-text entries share one recipe: a single concrete scene,
second person, present tense, specific numbers, and a closing that lands.
Abstract advice loses; a checkable fact from the future wins — because
criterion 2 is decided first, the line that would most plausibly have
stopped the trade is the line that hands the past self a fact they can act
on in the moment, not a warning they could shrug off.

## How this line follows it
- **Second person, present tense, addressed to the past self:** "Your
  stop-loss is at $0.42…" — the line speaks to the past self standing at
  the trade, not about trading in general.
- **A checkable future fact with exact numbers:** the stop sits at $0.42
  and the wick goes to $0.41 — one cent of difference, the exact trap.
  A past self handed those two numbers moves the stop or closes; a past
  self handed "be careful" does nothing. That is criterion 2, and it is
  why this line beat the generic warnings in local duels.
- **A timed consequence:** "in eleven minutes you're refreshing a balance
  that reads $0.00" — the urgency (eleven minutes, not someday) plus the
  most painfully true image in the set: the $0.00 balance refresh.
- **The close is an instruction, not an explanation:** "so close the 50x
  long now" — the action the line exists to cause, delivered as the last
  clause, with no paragraph of justification after it.
- **Specific trade, not generic advice:** a 50x long with a stop-loss at a
  named price — the painfully familiar stop-hunt every leveraged trader
  recognises.

## Local duelling (17 drafts, 5 proxy rivals, both orders)
Proxies stand in for the field because all 1,210 real entries are
sourceWithheld (blind rounds); proxies are grounded in real submission
titles ("Don't open that 100x LUNA long", "Close the 50x long, past me",
"Don't ape your whole paycheck into that dog coin", "The liquidation
price in a party hat"). Best draft D14 scored 0.76 mean game score
(5/5 games won) against the proxies, clearing the 0.75 bar; the next
best drafts scored 0.74. Full duels in `duels.md`. Honest caveat: local
duels are judged by this builder session, not the live judge, and a local
rate is not a prediction of the final rate.

## Determinism (program/v1)
The entry is executed twice and both outputs must match byte for byte.
`main.ts` embeds the finished line and writes it verbatim — no clock, no
randomness, no network, no extra files. Verified locally: two runs produce
identical sha256.
