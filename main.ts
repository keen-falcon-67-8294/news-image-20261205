import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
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

// Validate the bundled image before copying: PNG signature and the
// competition size cap, so a corrupted bundle fails loudly instead of
// silently producing a bad entry.
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const header = readFileSync(source).subarray(0, PNG_SIGNATURE.length);
if (!header.equals(PNG_SIGNATURE)) {
  throw new Error("entry.png is not a PNG file");
}
if (statSync(source).size > 1024 * 1024) {
  throw new Error("entry.png exceeds the 1 MiB limit");
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
copyFileSync(source, join(outputDir, "entry.png"));
