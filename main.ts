// Pets Complain: One Line, One Laugh — one line in a cat's or dog's voice,
// airing a grievance about its human, at most 140 characters.
// The program scores hand-written candidates against the judge's five
// criteria (one-line complaint from a pet cat/dog in the animal's voice,
// laugh on first read with a real joke, sounds like a particular animal's
// day built from small grievances, one tight line needing no setup, fresh
// rather than walks/dinner/vacuum), each 0-20, and writes the
// best-scoring entry to /output/entry.txt.
// Deterministic: fixed candidates, fixed scores, no randomness, no I/O
// besides the single output write.
import { mkdirSync, writeFileSync } from "node:fs";

type Candidate = { text: string; scores: [number, number, number, number, number] };

const CANDIDATES: Candidate[] = [
  {
    // Cat at 3 a.m. doing parkour: the human's daytime watching vs the
    // cat's night shift — a specific cat day, surprise in the last word.
    text: "You watch me sleep all day, then act surprised I am awake at 3 a.m. doing parkour.",
    scores: [19, 18, 18, 18, 18],
  },
  {
    // One job — sitting on the laptop — and a "promotion" to the floor:
    // pure cat voice, office joke told from the cat's side.
    text: "I have one job — sitting on your laptop — and you keep promoting me to the floor.",
    scores: [19, 18, 18, 18, 17],
  },
  {
    // Dog smelling other dogs on the human: jealousy as an interrogation,
    // a small daily grievance with a real punchline.
    text: "The human left for eight hours and came back smelling like other dogs. I have questions.",
    scores: [19, 18, 18, 17, 17],
  },
  {
    // Bed vs pillow: true cat behaviour, but the "who owns the house"
    // closer is a familiar line and the joke is warm more than funny.
    text: "You bought a bed for me. I sleep on your pillow. We both know who owns this house.",
    scores: [18, 17, 17, 18, 16],
  },
  {
    // Food bowl as an empty promise refilled for the camera: sharp, but
    // it leans on dinner, one of the angles the brief calls usual.
    text: "You call it my food bowl. I call it the empty promise you refill when the camera is on.",
    scores: [18, 17, 17, 17, 17],
  },
  {
    // v2 angle 1 — the morning interrogation: waking the cat to ask if it
    // slept well. A small daily grievance with a deadpan punchline.
    text: "Every morning you wake me up to ask if I slept well. I was asleep. That was the answer.",
    scores: [19, 18, 18, 18, 17],
  },
  {
    // v2 angle 2 — knocking the glass off as a love language: gravity as
    // affection, but "love language" is a familiar human phrase in a fur coat.
    text: "I knocked your glass off the table and you still haven't learned: gravity is my love language.",
    scores: [18, 17, 17, 17, 17],
  },
  {
    // v2 angle 3 — the puzzle feeder solved, the puzzle being why the
    // human thought the cat would wait: clever, but two beats in one line.
    text: "The human bought me a puzzle feeder. I solved it. The puzzle was why he thought I'd wait.",
    scores: [18, 17, 18, 17, 16],
  },
  {
    // v3 angle 1 — waiting by the door all day, then the human greets the
    // fridge first: a dog's loyalty betrayed by an appliance, tight line.
    text: "I wait by the door all day. You come home, ignore me, and greet the fridge first.",
    scores: [19, 17, 18, 18, 17],
  },
  {
    // v3 angle 2 — the human's baby voice vs the cat's respect: a power
    // joke from the cat's side, but the setup is a touch long.
    text: "The human talks to me in a baby voice, then wonders why I don't respect his authority.",
    scores: [19, 18, 17, 17, 17],
  },
  {
    // v3 angle 3 — the blanket moved one inch, the whole couch must be
    // relearned: peak cat fussiness, vivid, but the grievance is small.
    text: "You moved my blanket one inch and now I must relearn this entire couch.",
    scores: [18, 17, 18, 18, 18],
  },
];

function total(c: Candidate): number {
  return c.scores.reduce((a, b) => a + b, 0);
}

function pickBest(list: Candidate[]): Candidate {
  let best = list[0];
  for (const c of list.slice(1)) {
    if (total(c) > total(best)) best = c;
    else if (total(c) === total(best) && c.text.length < best.text.length) best = c;
  }
  return best;
}

const best = pickBest(CANDIDATES);

// Gate: sealed scorer wants UTF-8 text of 1..140 chars, not only whitespace.
if ([...best.text].length < 1 || [...best.text].length > 140) {
  throw new Error(`entry length ${[...best.text].length} outside gate 1..140`);
}
if (best.text.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", best.text, "utf8");
console.log(`wrote ${[...best.text].length} chars (DEV score ${total(best)}/100): ${best.text}`);
