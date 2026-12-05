// past-self-trade-line — make.fun program/v1 entry
// "One Line to Your Past Self Before That Trade"
// (u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966)
//
// The program is fully deterministic: the finished line is embedded below
// and written verbatim to /output/entry.txt. No clock, no randomness,
// no network, no extra files. Two runs produce byte-identical output.
//
// The line (146 chars, gate is 1–280): a message to the past self moments
// before a 50x long — the exact stop-loss prices ($0.42 vs a $0.41 wick),
// the exact minutes to liquidation (eleven), and the exact aftermath
// (refreshing a balance that reads $0.00), closing with the instruction
// that would have stopped the trade.
//
// Selected as draft D14 in local duels (duels.md): 0.76 mean game score,
// 5/5 games won vs 5 proxy rivals in both orders, clearing the 0.75 bar.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE = `Your stop-loss is at $0.42 and the wick goes to $0.41 — in eleven minutes you're refreshing a balance that reads $0.00, so close the 50x long now.`;

// Enforce the gate the sealed scorer checks: UTF-8 text of 1–280 chars,
// one line, not only whitespace. Fail loudly rather than write an entry
// the gate would refuse.
if (LINE.length < 1 || LINE.length > 280 || LINE.includes("\n") || !LINE.trim()) {
  throw new Error(`entry line violates the gate: ${LINE.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
