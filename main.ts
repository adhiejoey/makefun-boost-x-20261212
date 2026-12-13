// Boost-X entry for boost-x-daily-20261212-2000 (Node 22, standard library only).
// The entry is the four quote posts listed in POSTS.json, each quoting a different
// @makefunai pool post; this program only copies that list to the output directory
// and exits 0, byte-identical on every run.

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const POSTS_FILE = 'POSTS.json';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, POSTS_FILE), join(OUTPUT_DIR, POSTS_FILE));
} catch (err) {
  console.error(`${POSTS_FILE} could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
