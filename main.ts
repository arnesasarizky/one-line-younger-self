import { mkdirSync, writeFileSync } from "node:fs";

// One Line to Your Younger Self — u-boothlord-one-line-to-your-younger-self-22e97f76
// A first-person warning from an older self who paid for the lesson in full:
// a concrete number on each side of the mistake, a real cost, and a small
// completed act a camera could see at the end.

const line =
  "Kid, the loan you take at nineteen to look rich will cost you seven years of saying no — pay the last note, cut the card in half, and eat rice on the porch like a free man.";

// The sealed scorer only accepts 1–200 characters; refuse to write a line
// that would fail the gate instead of shipping an invalid entry.
const length = [...line].length;
if (length < 1 || length > 200) {
  throw new Error(`entry line is ${length} characters, outside the 1–200 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
