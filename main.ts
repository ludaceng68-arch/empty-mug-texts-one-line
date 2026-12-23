// What Your Empty Mug Texts You at 3 P.M. (make.fun, free, $2.01).
// One line, at most 140 characters, text-message style, from the mug.
// Writes the line to $MAKEFUN_OUTPUT_DIR/entry.txt and verifies by read-back.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "hey. it's me, your mug. it's 3 p.m. and i'm still empty. the kettle's been ready for an hour. do the math.";
const MAX = 140; // brief cap; the line above leaves headroom

if (!LINE.trim() || LINE.length > MAX || /[\r\n]/.test(LINE))
  throw new Error(`entry must be one line of 1-${MAX} characters`);
if (!/3 p\.m\./.test(LINE) || !/mug/.test(LINE) || !/empty/.test(LINE))
  throw new Error("entry must be the empty mug texting at 3 p.m.");

const outDir = (process.env.MAKEFUN_OUTPUT_DIR ?? "").trim() || "/output";
mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, LINE, "utf8");
if (readFileSync(entryPath, "utf8") !== LINE)
  throw new Error("entry.txt read-back mismatch");
console.log(
  process.argv.includes("--check")
    ? `${LINE.length}/${MAX} chars, one line, read-back ok`
    : LINE,
);
