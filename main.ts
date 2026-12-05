import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line, kept clause by clause so each image can be reviewed on its own.
const HOOK = "One country, 17,508 islands";
const SCENES = [
  "dive with mantas at dawn",
  "lunch on rendang in a Padang house older than your nation",
  "watch dragons on Komodo by dusk",
];
const CALL_TO_ACTION = "book the flight before your feed shows you someone else's.";

const LINE = `${HOOK}: ${SCENES.join(", ")} — ${CALL_TO_ACTION}`;

const MIN_CHARS = 1;
const MAX_CHARS = 280;
// Anything a renderer may treat as a line break: LF, VT, FF, CR, NEL, LS, PS.
const LINE_BREAK = /[\n\v\f\r\u0085\u2028\u2029]/u;

function validate(line: string): void {
  if (LINE_BREAK.test(line)) {
    throw new Error("line must not contain a line break");
  }
  if (line !== line.normalize("NFC")) {
    throw new Error("line must be NFC-normalized so its character count is stable");
  }
  if (line !== line.trim()) {
    throw new Error("line must not have leading or trailing whitespace");
  }
  const chars = [...line].length; // count Unicode code points, not UTF-16 units
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(`line must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${chars}`);
  }
}

validate(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outFile = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE, "utf8");

// Read back to confirm exactly these bytes landed (no trailing newline, no transcoding).
if (!readFileSync(outFile).equals(Buffer.from(LINE, "utf8"))) {
  throw new Error(`${outFile} does not match the expected line`);
}
