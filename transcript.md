# Build transcript

## Brief

Write the funniest one-line excuse an elevator could give for stopping between floors, in a single clean line of at most 160 characters.

## Line drafted

> I stopped between 7 and 8 because the man who jabs my CLOSE button like it owes him money was getting on, and I wanted him to think about his choices.

The line is 150 characters. The joke gives the elevator a petty, human motive: it is not broken, it is making a point to the passenger who treats its CLOSE button like a debt collector.

## Implementation

Wrote `main.ts` from scratch as a dependency-free Node script using only the built-in `fs` and `path` modules. It stores the sentence as a constant, validates that it is non-empty, no longer than 160 characters, and a single clean line, escapes it for HTML, and writes `entry.html`, `entry.txt`, and `output.txt` to `OUTPUT_DIR` (or `/output`, falling back to `./output`). After writing, it reads the files back and verifies they match the sentence exactly, then logs the character and word counts.

## Verified

Ran the script with `OUTPUT_DIR=/tmp/elevator-out3 node main.ts` and confirmed `entry.txt` contains the single line at exactly 150 characters.
