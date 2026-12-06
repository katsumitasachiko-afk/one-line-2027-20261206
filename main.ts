import { chmodSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { TextDecoder } from "node:util";

try {
  const bytes = readFileSync(new URL("./line.txt", import.meta.url));
  const text = new TextDecoder("utf-8", {
    fatal: true,
    ignoreBOM: true,
  }).decode(bytes);

  if (!text.endsWith("\n")) {
    throw new Error("line.txt must end with exactly one LF byte.");
  }

  const prediction = text.slice(0, -1);

  if (prediction.trim().length === 0) {
    throw new Error("line.txt must contain a nonempty prediction, not whitespace.");
  }

  if (/[\p{Cc}\p{Cf}\u2028\u2029]/u.test(prediction)) {
    throw new Error(
      "line.txt must be one line with no control, format, or line-separator characters and exactly one final LF.",
    );
  }

  const characterCount = [...prediction].length;

  if (characterCount > 200) {
    throw new Error(
      `line.txt has ${characterCount} Unicode code points; the maximum is 200.`,
    );
  }

  const directory = process.env.MAKEFUN_OUTPUT_DIR;

  if (directory !== undefined) {
    if (directory === "" || !statSync(directory).isDirectory()) {
      throw new Error("MAKEFUN_OUTPUT_DIR must name an existing directory.");
    }

    const artifact = join(directory, "entry.txt");
    writeFileSync(artifact, bytes, { mode: 0o644 });
    // Creation modes are masked by umask and do not reset existing permissions.
    chmodSync(artifact, 0o644);
  }

  process.stdout.write(bytes);
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  process.stderr.write(`Cannot produce entry: ${message}\n`);
  process.exitCode = 1;
}
