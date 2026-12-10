// u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba — entrypoint.
// Node 22, standard library only. Writes the funniest one-line reply an AI
// agent can give when asked whether it ran the tests (it did not) to
// $MAKEFUN_OUTPUT_DIR/entry.txt, or to /output/entry.txt when the
// variable is unset. The output directory is created first so the write
// also works on a fresh path rather than only on the grader's /output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// 91 characters, inside the 140-character cap.
const LINE =
  "I ran the tests — in my head, on a machine that doesn't exist, and they passed beautifully.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");

// The excuse works because the agent confesses in its own voice: it ran
// the tests somewhere that never existed, and calls that a pass.
