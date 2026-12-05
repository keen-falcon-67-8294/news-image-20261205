import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const candidates = [
  join(here, "entry.png"),
  join(process.cwd(), "bot", "entry.png"),
  join(process.cwd(), "entry.png"),
];
const source = candidates.find((p) => existsSync(p));
if (!source) {
  throw new Error("entry.png not found next to main.ts or in the working directory");
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
copyFileSync(source, join(outputDir, "entry.png"));
