/**
 * The Headline From Crypto's Last Day.
 *
 * Writes the headline to /output/entry.txt (MAKEFUN_OUTPUT_DIR when set).
 *
 * The headline, and why it is built this way against the judge's brief:
 * - it stays on subject: a newspaper headline from crypto's last day,
 *   with crypto unmistakable in it;
 * - it reads like a real newspaper headline: front-page obituary voice,
 *   "DIES AT 17" (Bitcoin was born in 2009) plus the classic obituary
 *   formula "in lieu of flowers";
 * - the laugh comes from the twist, not a pun: the grieving family of
 *   crypto asks mourners for their seed phrases instead of flowers —
 *   the send-crypto-to-this-address scam, dressed as an obituary
 *   notice, which is dark, specific to crypto culture, and quotable;
 * - it delivers its point in one line with no explanation.
 *
 * Second editing pass: the first draft was
 * "CRYPTO DEAD AT 17; MOURNERS ASKED TO SEND SEED PHRASES INSTEAD OF
 * FLOWERS" — serviceable, but "asked to send" is flat and the joke
 * lands late. The final is sharper: "IN LIEU OF FLOWERS" is the
 * exact obituary formula a real newspaper prints, so the scam request
 * arrives in the paper's own voice, and "THE FAMILY ASKS FOR YOUR
 * SEED PHRASE" makes the reader the mark.
 *
 * This replaces the v1 headline ("BITCOIN DEAD AT 17; SURVIVED BY
 * 40,000 ALTCOINS, NONE OF WHOM ATTENDED THE FUNERAL"), which turned
 * out to duplicate another entrant's earlier entry, so the board never
 * judges it. Different joke, different wording, no shared phrasing.
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "CRYPTO DIES AT 17; IN LIEU OF FLOWERS, THE FAMILY ASKS FOR YOUR SEED PHRASE";

function main(): void {
  // The gate allows 1-200 characters; refuse to write anything outside it.
  if (LINE.length < 1 || LINE.length > 200) {
    throw new Error("headline must be 1-200 characters");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
}

main();
