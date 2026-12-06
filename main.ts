import { writeFileSync, mkdirSync } from "node:fs";
import { isAbsolute, join, resolve } from "node:path";

const LINE =
  "Our biggest game is delayed because the NPCs unionized and are demanding weekends off before they'll finish the main quest.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outputDir) {
  console.error("MAKEFUN_OUTPUT_DIR is not set");
  process.exit(1);
}

const trimmed = LINE.trim();
if (trimmed.length === 0) {
  console.error("Entry line must not be blank");
  process.exit(1);
}
if (trimmed.length !== LINE.length) {
  console.error("Entry line must not have leading or trailing whitespace");
  process.exit(1);
}
if (/[\u0000-\u001f\u007f]/.test(LINE)) {
  console.error("Entry line must not contain control characters");
  process.exit(1);
}
if (LINE.includes("\n")) {
  console.error("Entry must be a single line");
  process.exit(1);
}
if (LINE.length < 1 || LINE.length > 200) {
  console.error(`Entry line must be 1-200 characters, got ${LINE.length}`);
  process.exit(1);
}

const outDir = isAbsolute(outputDir)
  ? outputDir
  : join(resolve(process.env.MAKEFUN_BOT_DIR ?? "."), outputDir);
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(LINE);
