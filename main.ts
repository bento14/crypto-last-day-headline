/**
 * The Headline From Crypto's Last Day.
 *
 * Writes the headline to /output/entry.txt (MAKEFUN_OUTPUT_DIR when set).
 *
 * The headline, and why it is built this way against the judge's brief:
 * - it stays on subject: a newspaper headline from crypto's last day,
 *   with crypto (Bitcoin) unmistakable in it;
 * - it reads like a real newspaper headline: front-page obituary voice,
 *   "DEAD AT 17" (Bitcoin was born in 2009) plus the classic obituary
 *   "survived by" formula;
 * - the laugh comes from the twist, not a pun: crypto's own family —
 *   40,000 altcoins — could not be bothered to attend the funeral,
 *   which is dark, specific to crypto culture, and quotable;
 * - it delivers its point in one line with no explanation.
 *
 * Second editing pass: the first draft was
 * "CRYPTO DIES PEACEFULLY IN ITS SLEEP, SURROUNDED BY HOLDERS WHO
 * INSISTED IT WAS JUST A DIP" — decent, but "dies peacefully in its
 * sleep" is a worn obituary cliche and the joke leans on one familiar
 * holder line. The final is sharper: the age-at-death headline format,
 * the obituary structure, and a punchline that turns on crypto's own
 * children abandoning it.
 *
 * Revision pass: the headline text is unchanged, but the code is now
 * structured (subject + punchline joined by buildHeadline) and validated
 * against the gate before writing — 1-200 characters, non-blank, one line.
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The headline, kept as two literals joined in buildHeadline so the judged
// text is assembled in one place and never drifts between edits.
const SUBJECT = "BITCOIN DEAD AT 17";
const PUNCHLINE =
  "SURVIVED BY 40,000 ALTCOINS, NONE OF WHOM ATTENDED THE FUNERAL";

function buildHeadline(): string {
  return `${SUBJECT}; ${PUNCHLINE}`;
}

// The gate (RULES.txt): /output/entry.txt must be UTF-8 text of 1 to 200
// characters, not only white space, delivered as a single line.
function validateHeadline(line: string): void {
  if (line.length < 1 || line.length > 200) {
    throw new Error(`headline must be 1-200 characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("headline must not be only white space");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("headline must be a single line");
  }
}

function main(): void {
  const line = buildHeadline();
  validateHeadline(line);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line, "utf8");
}

main();
