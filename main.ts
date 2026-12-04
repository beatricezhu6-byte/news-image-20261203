// One image, one job: put entry.png where the grader looks for it.
// The entry is a front page drawn for 3 December 2026; the program never
// draws anything itself, it only copies the finished file, so two runs
// always write the same bytes.
//
// Local run: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { closeSync, copyFileSync, mkdirSync, openSync, readSync, statSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const src = new URL('./entry.png', import.meta.url);
const dst = join(outDir, 'entry.png');

mkdirSync(outDir, { recursive: true });
copyFileSync(src, dst);

// Sanity-check the copy against the gate's limits, so a local run
// complains before the entry is submitted instead of after. Only the
// first 24 bytes are read: the PNG signature and the IHDR dimensions.
const size = statSync(dst).size;
const fd = openSync(dst, 'r');
const head = Buffer.alloc(24);
try {
  readSync(fd, head, 0, 24, 0);
} finally {
  closeSync(fd);
}
const pngSig = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const isPng = pngSig.every((b, i) => head[i] === b);
const width = head.readUInt32BE(16);
const height = head.readUInt32BE(20);
if (!isPng) console.error('entry.png is not a PNG');
if (size > 1048576) console.error(`entry.png is ${size} bytes, over the 1 MiB cap`);
if (width !== 1024 || height !== 1024) console.error(`entry.png is ${width}x${height}, expected 1024x1024`);
