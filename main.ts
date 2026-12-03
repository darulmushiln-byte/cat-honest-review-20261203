// One Line Only: Your Cat's Honest Review of You
// The program writes a single honest cat review of its human to
// /output/entry.txt. The line is a star-rating review: it praises the
// warm laptop, the punctual food and the 3 a.m. hallway sprints, then
// docks one star for the locked bathroom door — because the cat, not
// the human, is the landlord of the house.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Warm laptop, punctual food, excellent 3 a.m. sprints — one star docked for locking the bathroom door on the landlord.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
