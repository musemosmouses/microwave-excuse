// The Microwave's Best Excuse — a make.fun one-liner entry.
// This program emits exactly one sentence of microwave excuse, spoken in
// the appliance's own deadpan voice, into /output/entry.txt. The text is
// a constant: the judge rates the words themselves, so the run must be
// byte-identical every time — no input, no clock, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line itself: the microwave presents its three visible proofs of work
// (the spin, the light, the beep) and pins the cold middle on the one force
// it cannot argue with — physics. One sentence, one concrete detail, and a
// shrug the whole kitchen can repeat out loud.
const LINE =
  "The plate spun, the light was on, I beeped right on time — if the middle is still cold, take it up with physics, not me.";

// The grader mounts the output directory at /output and hands it over as
// MAKEFUN_OUTPUT_DIR; outside the sandbox the same variable points at a
// scratch folder, so the fallback only matters for local runs.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE + "\n", "utf8");
