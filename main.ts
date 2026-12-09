// Entry program for make.fun's "How to Make Madam Moiselle Perfume" bounty.
// Writes the DIY recipe to <output>/entry.txt (UTF-8, no trailing newline).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Top: bergamot 6, orange 4, mandarin 3, orange blossom 2. Heart: Turkish rose 3, jasmine 2, ylang ylang 2, mimosa 1. Base: patchouli 2, vanilla 2, vetiver 1, tonka 1, opoponax 1, white musk 1. 10ml jojoba; macerate 4 weeks dark, shake daily. Patch-test first; never use undiluted.";

// Gate: the recipe must be 1-280 characters (the scorer's valid range).
if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(`entry must be 1-280 characters, got ${ENTRY.length}`);
}

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? join(import.meta.dirname, "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
