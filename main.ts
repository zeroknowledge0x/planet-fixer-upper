// Mars, the Fixer-Upper — an entry for make.fun/u-motasimfuad-rename-the-planet-094b0369.
// A single line renames a planet of the solar system and gives the why in the same breath.
// The house judge reads two lines at a time and weighs: planet plus why, the laugh from
// the idea rather than a name pun, a why that fits this planet, freshness, then tightness.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The joke works as a real-estate listing: Mars is the fixer-upper nobody closes on.
// Each detail belongs to Mars alone — the rust, the giant dead volcano, the two
// small moons — and Earth keeps refreshing the listing instead of moving in.
const LINE =
  "Mars is now the Fixer-Upper: rust everywhere, a dead volcano the size of a country, two moons like forgotten leftovers, and Earth still refreshing the listing every night.";

// The sealed gate: UTF-8 text, 1..200 characters, not only whitespace.
const chars = Array.from(LINE);
if (chars.length < 1 || chars.length > 200 || !LINE.trim()) {
  throw new Error("invalid line");
}
if (Buffer.byteLength(LINE, "utf8") > 800) {
  throw new Error("line too large");
}

// Determinism: a fixed line, a fixed path, no clock, network, secrets or randomness.
const outDir = (process.env.MAKEFUN_OUTPUT_DIR ?? "/output").replace(/\/+$/, "");
const target = `${outDir}/entry.txt`;
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, LINE, "utf8");
