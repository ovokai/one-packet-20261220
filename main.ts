// One Packet, One Genius Upgrade
// Writes a single sentence (<=180 chars) naming the best instant-noodle upgrade.
import { mkdirSync, writeFileSync, readdirSync, rmSync, chmodSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const sentence =
  "Toss the steaming noodles with a knob of miso butter until it melts into a glossy, salty-sweet, deeply savoury sauce that coats every springy strand like ramen-shop gold.";

if (sentence.length < 1 || sentence.length > 180) {
  throw new Error(`sentence length ${sentence.length} out of range 1-180`);
}
if (sentence.includes("\n") || sentence.includes("\r")) {
  throw new Error("sentence must be a single line");
}

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(here, "output");
mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, sentence, "utf8");
chmodSync(outFile, 0o644);
console.log(`wrote ${sentence.length} chars to ${outFile}`);
