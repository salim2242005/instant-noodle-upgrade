// One Instant Noodle Pack, One Genius Upgrade
// Entry for make.fun bounty u-bryanphan-one-instant-noodle-pack-one-genius-upgrade-cc669993
// Writes one mouth-watering sentence about the single best upgrade for a
// packet of instant noodles to /output/entry.txt.
// Deterministic: no network, no randomness, no secrets, no input files.
//
// The upgrade, in brief: a jammy six-minute egg — the ramen-shop move every
// home cook can actually do. The golden yolk melts into the broth and
// enriches it, turning a 50-cent packet into a restaurant-grade bowl.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Drop a jammy six-minute egg into the bowl and let its golden yolk melt into the broth, turning a 50-cent packet into a ramen-shop feast.";

// The gates in RULES.txt require 1-180 characters and a single sentence.
// Fail loudly instead of writing an invalid entry if the line ever
// drifts outside that range or stops being one line.
if (LINE.length < 1 || LINE.length > 180) {
  throw new Error(
    `Line must be 1-180 characters, got ${LINE.length}`,
  );
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("Line must be a single sentence with no newline characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
