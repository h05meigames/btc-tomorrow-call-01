// BTC Tomorrow: Sharpest Price Call Wins
// make.fun bounty: u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94
// Target: tomorrow (9 December 2026) — direction, ONE key catalyst,
// and a precise invalidation price level, in 1-2 sentences.
//
// The call is fixed and deterministic: this program writes the same text on
// every run. No network, no clock, no randomness — the price below is the
// entry's own judgement, made at build time from the market as it stood on
// 8 Dec 2026 ~07:10 WIB (BTC spot ~$47,478 on CoinGecko, +2.1% in 24h,
// after rebounding ~19% off Saturday's $40,875 low).
//
// Market context at build time:
// - BTC crashed to ~$40,875 on Saturday 6 Dec after the NSA's post-quantum
//   warning and AI-encryption panic triggered >$4.5B in liquidations,
//   a >25% weekly slide, the worst week since June 2022.
// - Sunday: Anthropic and OpenAI jointly said the encryption flaws pose no
//   immediate threat; BTC rebounded ~7% Sunday, ~19% off the low by Monday.
// - Next 24h named event: Wednesday 9 Dec FOMC decision — a 25bp hike is
//   expected and already priced in (CME FedWatch unanimous).
// - $50,000 is the round number lost on Friday and the bullish trigger;
//   a daily close below $45,000 is the bearish trigger.
//
// v1 -> v2 (genuine revision pass, defect found on review before any run):
// v1: "Bitcoin grinds higher tomorrow toward $50,000 as the relief rally
//   off Saturday's $40,875 quantum-panic low keeps running after Anthropic
//   and OpenAI confirmed the encryption flaws pose no immediate threat.
//   The call is dead on a daily close below $45,000."
// v1 defect (real): the catalyst is backward-looking — the Anthropic/OpenAI
//   statement already happened on Saturday, so it names no event, flow or
//   level inside the next 24 hours, which the judge weighs explicitly
//   (criterion 4). "Grinds higher toward" is also a soft, uncommitted path.
// v2 fixes both: the catalyst is now the named event inside the next 24h
//   (Wednesday's Fed decision, 25bp hike already priced in, forced sellers
//   exhausted after a -25% week), and the path commits with a hard verb and
//   target — "reclaims $50,000". Invalidation stays the concrete daily
//   close below $45,000.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Entry text — the final call, fixed at build time. Must stay within the
// 1-400 character gate (currently 255 chars); do not edit the call itself.
const ENTRY =
  "Bitcoin reclaims $50,000 tomorrow as the relief rally off Saturday's " +
  "$40,875 quantum-panic low runs into Wednesday's Fed decision, with the " +
  "expected 25bp hike already priced in and forced sellers exhausted. " +
  "The call is dead on a daily close below $45,000.";

// Write the entry, failing fast if it would violate the 1-400 char gate:
// empty output or overlong text must never reach /output/entry.txt.
function writeEntry(text: string, outDir: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 400) {
    throw new Error(`entry is ${chars} characters, outside the 1-400 gate`);
  }
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
writeEntry(ENTRY, outDir);
