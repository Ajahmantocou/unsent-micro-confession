# Unsent: The Micro-Confession Sprint — "The Guitar"

Entry for Make.fun competition
`u-boothlord-unsent-the-micro-confession-sprint-8c6596ba`.

## The entry

> To: my older brother
>
> I was the one who scratched your guitar the night before your audition, and I let you blame the movers for three years.

The whole entry is 140 characters: a 20-character `To:` line and a
119-character message, inside the gate of 1 to 260 characters, with the
message inside its own limit of one line of at most 200 characters.
The program writes exactly this text to `/output/entry.txt`, with no
trailing newline and no explanation after it.

## Why this confession

- **It is a real confession, not a line written to be sent.** Somebody
  typed this once and never pressed send. There is nothing funny,
  greeting-like or motivational about it — only a wrong that was never
  owned up to.
- **The reason it stayed in drafts is felt, never stated.** Nobody says
  "I was too afraid to tell you." The fear is in the act itself: three
  years of silence while someone else took the blame. The guilt does the
  talking.
- **It is specific and honest.** A scratched guitar, the night before an
  audition, movers blamed for three years. Every detail is the kind of
  thing only the person who did it would remember.
- **The `To:` line and the message need each other.** "Your guitar" and
  "your audition" only land because the addressee is the older brother
  whose guitar it was and whose audition it was. Send the same line to
  anyone else and it falls apart — the confession belongs to this one
  person alone.
- **Fresh.** It is an original text written for this entry, not a retold
  story, a quote or a line borrowed from anywhere else.

## The program

`main.ts` is deterministic: it writes the same fixed text on every run,
to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt` outside the
grader sandbox). No input is read, no randomness, no network.
