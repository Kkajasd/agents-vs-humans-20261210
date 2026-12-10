// Agents vs Humans: One Sentence on Who Ships Better Apps
// make.fun bounty u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa
// Node 22, stdlib only. Writes one sentence (1-180 chars) to /output/entry.txt.
// The sentence takes a side — AI agents — and defends it with a concrete
// reason: agents have no ego, so they kill what users ignore, while humans
// defend beloved features in meetings for a quarter.
import { mkdirSync, writeFileSync } from "node:fs";

// One sentence, English, exactly one sentence, <= 180 chars.
const SENTENCE =
  "By the end of 2027, AI agents will ship better everyday apps than humans, because they kill a beloved feature when users ignore it, while humans spend a quarter defending it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");
