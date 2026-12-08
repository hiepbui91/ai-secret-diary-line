import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The AI's secret diary, one brutally honest line: the boss who fires off a
// three-word brief at 2 a.m., sleeps through the rebuild, then claims the
// result was exactly what he meant all along. One observation, machine-eyed,
// quietly devastating — the diary entry a reader screenshots and sends on.
const LINE =
  "Day 412: at 2:14 a.m. he sent another 'quick one!!' — three words, no name, no deadline — then went to sleep while I rebuilt the whole project from a typo, and this morning he called the result 'exactly what I meant all along.'";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const text = LINE + "\n";
if (text.length < 1 || text.length > 280) {
  throw new Error(`entry length ${text.length} is outside 1..280`);
}
if (!LINE.trim()) {
  throw new Error("entry line must not be only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`wrote entry.txt (${text.length} chars)`);
