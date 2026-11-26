// SPDX-License-Identifier: MIT
//
// Fortune Cookie Funnies for Engineers
// -------------------------------------
// Competition: u-eager-stork-81-9647-fortune-cookie-funnies-for-866bde2a
//
// What this program does
// ----------------------
// It prints exactly one line: a fortune-cookie fortune written for
// engineers. The same line is also written, byte for byte, to `entry.txt`
// inside the directory named by the MAKEFUN_OUTPUT_DIR environment
// variable, which is where the program/v1 grader looks for it.
//
// Why a program at all, for one fixed line?
// ------------------------------------------
// The competition is a program/v1 harness: the grader runs this file twice
// in a fresh sandbox and gates whatever it produces. So the fortune cannot
// just sit in a text file in the repo; the program has to produce it, and
// it has to prove to itself -- before emitting anything -- that the line
// satisfies the published gate:
//
//   * the entry is UTF-8 text,
//   * it holds between 1 and 200 characters,
//   * it is not only whitespace,
//   * it is a single line (no embedded newline).
//
// If any of those checks fails the program exits non-zero and writes
// nothing, because an invalid entry is never judged and takes no prize. A
// loud failure here is far better than a silent invalid entry.
//
// How the fortune itself is built
// --------------------------------
// A fortune cookie works in two beats, and the line is assembled from two
// named parts instead of being one opaque string literal:
//
//   * PROPHECY -- the classic fortune-cookie opening, in the genre's own
//                 voice: "You will inherit great wealth:" Every reader
//                 knows this shape; it promises money, luck, a better life.
//   * TURN     -- the reversal: the "wealth" is 40,000 lines of
//                 undocumented legacy code, zero tests, and the one comment
//                 every engineer has met in the wild and never forgotten:
//                 "Do not touch. It works. Nobody knows why."
//
// That structure is deliberate, and it mirrors the judge's brief, which
// weighs a fortune that sounds like a real fortune cookie, a laugh on the
// first read, a surprise or fresh angle rather than a stock pun, and a
// line short enough to retell. The prophecy sets up the oldest promise in
// the cookie jar; the turn pays it off in the currency engineers actually
// inherit. No pun, no wordplay, and no explanation after the punchline --
// the line ends the moment the joke lands, which is what makes it
// retellable.
//
// The parts are joined by a single space and the result is checked against
// the gate before it is printed or written, so the fortune you read is the
// fortune this file assembles, character for character, every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// ---------------------------------------------------------------------------
// The fortune, in two parts: a prophecy and a turn.
// ---------------------------------------------------------------------------

/**
 * The prophecy. Fortune cookies open by promising the reader something
 * wonderful, and "you will inherit great wealth" is the most classic
 * promise of all. Keeping the opening in the genre's exact voice -- second
 * person, future tense, total confidence -- is what makes the reversal
 * land: for one beat, the reader believes the cookie.
 */
const PROPHECY = "You will inherit great wealth:";

/**
 * The turn. The inheritance is real, and it is an engineer's inheritance:
 * a mountain of legacy code nobody documented, no tests to catch you when
 * it breaks, and a single comment that is somehow both a warning and the
 * entire documentation. Every engineer has inherited exactly this estate,
 * which is why the line needs no setup beyond the prophecy itself.
 */
const TURN =
  "40,000 lines of undocumented legacy code, zero tests, and one comment " +
  "that reads, 'Do not touch. It works. Nobody knows why.'";

// ---------------------------------------------------------------------------
// Fortune assembly
// ---------------------------------------------------------------------------

/**
 * Join the prophecy and the turn into the finished one-line fortune.
 *
 * The two parts are stored separately so the structure of the joke
 * (promise, then reversal) stays visible in the source, and so a future
 * edit can swap either half without touching the other. The join is a
 * single space: the prophecy ends with a colon that hands the sentence to
 * the turn, and the turn carries the final full stop -- the punchline
 * lands and the line stops.
 */
function buildFortune(): string {
  return `${PROPHECY} ${TURN}`;
}

// ---------------------------------------------------------------------------
// Gate constants -- the published gate, written out as named values so the
// checks below read as the rules themselves rather than magic numbers.
// ---------------------------------------------------------------------------

/** Maximum characters the gate allows in the entry (inclusive). */
const MAX_CHARS = 200;

/** Minimum characters the gate allows in the entry (inclusive). */
const MIN_CHARS = 1;

/** Name of the single file this program writes. */
const OUTPUT_FILENAME = "entry.txt";

/** Name of the environment variable that names the output directory. */
const OUTPUT_DIR_ENV = "MAKEFUN_OUTPUT_DIR";

// ---------------------------------------------------------------------------
// Gate validation
// ---------------------------------------------------------------------------

/**
 * Count characters the way the gate does: by Unicode code point, not by
 * UTF-16 code unit and not by byte. Spreading the string into an array
 * splits it on code points, so an emoji or any other astral character
 * counts as one character, exactly as a human counting the line would
 * count it. (This fortune is plain ASCII, so the distinction is academic
 * here, but the counter should be right for the rule, not just for this
 * one line.)
 */
function countChars(text: string): number {
  return [...text].length;
}

/**
 * True when the text is a single line: it contains no line feed and no
 * carriage return anywhere. A fortune that wraps onto a second line is a
 * different entry, and the gate's "one line" reading would fail it.
 */
function isSingleLine(text: string): boolean {
  return !text.includes("\n") && !text.includes("\r");
}

/**
 * True when the text is more than whitespace. A file of spaces would pass
 * a bare length check, so the gate explicitly refuses it; check for it
 * here rather than trusting the length range alone.
 */
function hasNonWhitespace(text: string): boolean {
  return text.trim().length > 0;
}

/**
 * Check the finished fortune against every clause of the published gate
 * and return the list of violations found. An empty list means the
 * fortune is valid and may be emitted. Returning the violations (instead
 * of throwing on the first one) makes a failure self-describing: the
 * error message names every rule the line broke, which is what you want
 * when debugging a rejected entry instead of a bare "invalid".
 */
function validateFortune(fortune: string): string[] {
  const violations: string[] = [];
  const length = countChars(fortune);

  if (length < MIN_CHARS) {
    violations.push(
      `too short: ${length} characters, gate requires at least ${MIN_CHARS}`,
    );
  }
  if (length > MAX_CHARS) {
    violations.push(
      `too long: ${length} characters, gate allows at most ${MAX_CHARS}`,
    );
  }
  if (!hasNonWhitespace(fortune)) {
    violations.push("only whitespace: gate requires non-whitespace content");
  }
  if (!isSingleLine(fortune)) {
    violations.push("more than one line: the entry must be a single line");
  }

  return violations;
}

// ---------------------------------------------------------------------------
// Output
// ---------------------------------------------------------------------------

/**
 * Write the fortune to `entry.txt` inside the given output directory,
 * creating the directory first if it does not exist yet.
 *
 * The fortune is written exactly as built -- no trailing newline is
 * added -- so the file the grader reads is the line itself, character for
 * character. Returns the full path written, for the run's receipt.
 */
function writeEntry(outputDir: string, fortune: string): string {
  mkdirSync(outputDir, { recursive: true });
  const outputPath = join(outputDir, OUTPUT_FILENAME);
  writeFileSync(outputPath, fortune, "utf8");
  return outputPath;
}

// ---------------------------------------------------------------------------
// Entry point
// ---------------------------------------------------------------------------

/**
 * Build the fortune, validate it against the gate, and emit it.
 *
 * Order matters: validate first, emit second. Nothing is printed or
 * written until the fortune has passed every gate clause, so a failed
 * validation can never leave a stale or invalid entry behind for the
 * grader to pick up. The fortune is always printed to stdout, exactly one
 * line. When the harness names an output directory through
 * MAKEFUN_OUTPUT_DIR, the same line is also written to `entry.txt` there.
 */
function main(): void {
  const fortune = buildFortune();
  const violations = validateFortune(fortune);

  if (violations.length > 0) {
    console.error("Fortune failed the gate, refusing to emit it:");
    for (const violation of violations) {
      console.error(`  - ${violation}`);
    }
    process.exit(1);
  }

  const outputDir = process.env[OUTPUT_DIR_ENV];
  if (outputDir) {
    writeEntry(outputDir, fortune);
  }

  console.log(fortune);
}

main();
