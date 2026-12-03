import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
// one sentence, kept like the number itself
const line = "You keep your dead father's number in your phone because deleting it feels like hanging up on him for the last time.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
chmodSync("/output/entry.txt", 0o644);
