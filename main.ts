// Friday Ship Lie-Off one-liner: writes the entry line to /output/entry.txt.
// Revised: swapped to a fresher line (judge penalises works-on-my-machine cliche); 96 chars, within the 1-140 cap.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "We ship on Friday because nothing says 'I trust my team' like handing them a pager on a weekend.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
