// Product Photo Prompt Formula — one reusable template plus one filled example.
// Writes the entry text to the grader output directory.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || process.env.MAKEFUN_BOT_DIR || "/output";

const formula =
  "Swap brackets only. FORMULA: \"[PRODUCT: name+material+color], centered on " +
  "[SURFACE: matte white acrylic], fills 70% frame, [ANGLE: 45° three-quarter, eye-level], " +
  "85mm lens, f/8, 1/125s, ISO 100, [LIGHTING: 60cm softbox 45° left, 5500K, " +
  "white bounce right, soft shadow], [BACKGROUND: seamless matte white #FFFFFF], " +
  "[STYLE: premium minimalist e-commerce], tack-sharp label, true color, no props, " +
  "no hands, no text, square 1:1.\"";

const example =
  "EXAMPLE: \"Matte black 350ml steel bottle, centered on matte white acrylic, " +
  "fills 70% frame, 45° three-quarter, eye-level, 85mm lens, f/8, 1/125s, ISO 100, " +
  "60cm softbox 45° left, 5500K, white bounce right, soft shadow, " +
  "seamless matte white, premium minimalist e-commerce, tack-sharp logo, " +
  "true color, no props, no hands, no text, square 1:1.\"";

const entry = formula + "\n\n" + example + "\n";

try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), entry, { mode: 0o644 });
} catch {
  const fallback = join(here, "entry.txt");
  writeFileSync(fallback, entry, { mode: 0o644 });
}
console.log(entry);
console.log("words:", entry.trim().split(/\s+/).length, "chars:", entry.length);
