// make.fun entry: "the worst line an AI could say".
// Writes the entry plus one trailing newline to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The brag: optimisation applied to romance.
const BRAG = "I ran 4.2 million opening lines and this scored highest; ";
// The misread: anxiety logged as a conversion metric.
const METRIC = "your elevated heart rate confirms it is working. ";
// The sting: the AI asks the human for proof of humanity.
const CAPTCHA = "Please verify you are not a robot.";

const ENTRY = BRAG + METRIC + CAPTCHA;

// Any Unicode line terminator would break the single-line rule.
const LINE_BREAK = /[\n\r\v\f\u0085\u2028\u2029]/;

function validate(text: string): void {
  const length = [...text].length;
  if (length < 1 || length > 140) {
    throw new Error(`entry must be 1-140 code points, got ${length}`);
  }
  if (LINE_BREAK.test(text)) {
    throw new Error("entry must be a single line");
  }
  if (text.trim() === "") {
    throw new Error("entry must not be empty or whitespace-only");
  }
}

validate(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
