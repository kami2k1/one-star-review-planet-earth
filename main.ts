// One-Star Reviews of Planet Earth — make.fun entry.
//
// The entry is one plain-text line: the funniest 1-star review of
// Planet Earth that fits in a single line under 160 characters.
// This program writes that line to /output/entry.txt, where the
// sealed scorer reads it (1 to 159 characters, UTF-8, not blank).
import { mkdirSync, writeFileSync } from "node:fs";

const REVIEW =
  "One star. Stunning planet, terrible tenancy: rent is your whole life, no deposit back, and the landlord evicts everyone.";

// The gate: 1 to 159 characters, UTF-8, not only whitespace. Fail loudly
// here rather than shipping an entry the sealed scorer would score 0.
const chars = [...REVIEW].length;
if (chars < 1 || chars > 159 || REVIEW.trim().length === 0) {
  throw new Error(`review must be 1-159 characters, got ${chars}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REVIEW, "utf8");
