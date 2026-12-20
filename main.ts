// Wi-Fi Dies, One Sentence: The Funny Backup Plan — make.fun entry.
// Writes one sentence describing a funny backup plan for when the
// Wi-Fi dies completely to entry.txt in the output directory
// (MAKEFUN_OUTPUT_DIR, default /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised: instead of abandoning the internet, the household
// rebuilds it out of paper and shouting — fridge notes as posts,
// hallway yelling as the group chat — and the classic router
// reboot gets rebranded as "server maintenance." One sentence,
// no names or links, and every clause is a concrete picture.
const entry =
  "If the Wi-Fi dies, we run the house like a paper internet: fridge notes are posts, shouting down the hallway is the group chat, and turning the router off and on counts as server maintenance.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
