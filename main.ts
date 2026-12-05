// Entry for "What Your Rice Cooker Has Been Waiting to Say" (make.fun).
// One original line: the rice cooker finally says the thing it has held
// in for years on the counter. The joke turns on one small, specific
// detail of living with its person: the "two minutes" that stretched
// into nine hours on Keep Warm, until the rice became a brick. The
// cooker's revenge is patient, not loud — it kept the rice warm out of
// spite, and it would do it again. The turn lands in the last five words,
// which is where the line ambushes the reader instead of announcing the
// joke. The line is 117 characters, inside
// the 1-140 gate, and the program enforces that gate before writing.
//
// Deterministic, Node 22 standard library only, no network. It writes the
// single line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt)
// and prints it. Run with: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I held ‘Keep Warm’ for nine hours out of spite. You said ‘two minutes.’ The rice is now a brick. I would do it again.";

function main(): void {
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > 140 || ENTRY.trim().length === 0) {
    throw new Error(`entry is ${chars} characters, outside the 1-140 gate`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(`${ENTRY} (${chars} chars)`);
}

main();
