import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = 'hotfix: revert Friday 5pm deploy; restore checkout';

try {
  const length = [...entry].length;
  if (length < 1 || length > 100 || !entry.trim() || /[\r\n]/u.test(entry)) {
    throw new Error('Entry must be one nonblank line of 1–100 code points');
  }

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  mkdirSync(outputDir, { recursive: true });
  // Emit only the subject: a trailing newline would change the entry bytes.
  writeFileSync(join(outputDir, 'entry.txt'), entry, 'utf8');
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`Failed to write entry: ${message}`);
  process.exitCode = 1;
}
