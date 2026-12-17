// Two Hours Late, One Perfect Excuse — make.fun entry. Writes $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Zero dependencies, no network, deterministic.
// Writer notes: the gate is re-checked here so a bad edit fails loudly
// on this machine instead of silently at grading time. Character count
// uses code points, word count splits on whitespace, links are refused.
// The output directory honours MAKEFUN_OUTPUT_DIR for local two-run tests
// and falls back to /output where the grader reads entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { entry } from "./entry.ts";

const MAX_CHARS = 180;
const MAX_WORDS = 24;
const chars = [...entry].length;
if (chars < 1 || chars > MAX_CHARS) throw new Error(`entry length ${chars} outside 1-${MAX_CHARS}`);
const words = entry.trim().split(/\s+/).length;
if (words > MAX_WORDS) throw new Error(`entry ${words} words over ${MAX_WORDS}`);
if (entry.trim().length === 0) throw new Error("entry is only whitespace");
if (/https?:|www\./i.test(entry)) throw new Error("entry must not contain links");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
