// Alien Field Notes: The Two Day Earth Review
// make.fun bounty: u-swift-raven-16-alien-field-notes-the-two-day-earth-7647b000
// Writes one alien tourist's review of planet Earth, exactly one line,
// to /output/entry.txt. The review carries a star rating, like a real
// travel review, and the punch lands on the species calming down.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW =
  "★★★☆☆ Earth: stunning blue views, but the locals queue for coffee, scream at glowing rectangles, and call it 'rush hour.' Would visit again — after the species calms down.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), REVIEW, "utf8");
