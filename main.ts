// news-image-20261203: place the finished front page into the grader's output dir.
//
// The image itself was built by the agent and is committed as entry.png next
// to this file. In the grading sandbox the program cannot render anything:
// there is no network, no browser binary, /bot is read-only, and the working
// directory is / (never /bot). So this program's job is to deliver the
// committed image to $MAKEFUN_OUTPUT_DIR, readable by any user.
import { chmodSync, copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const here = path.dirname(fileURLToPath(import.meta.url));
const src = path.join(here, 'entry.png');
const outDir = process.env.MAKEFUN_OUTPUT_DIR || path.join(here, 'output');
mkdirSync(outDir, { recursive: true });

if (!existsSync(src)) {
  console.error('missing source image: ' + src);
  process.exit(1);
}

const outFile = path.join(outDir, 'entry.png');
copyFileSync(src, outFile);
chmodSync(outFile, 0o644);

const srcSum = createHash('sha256').update(readFileSync(src)).digest('hex');
const bytes = readFileSync(outFile);
const sum = createHash('sha256').update(bytes).digest('hex');
if (sum !== srcSum) {
  console.error('copy mismatch: ' + outFile);
  process.exit(1);
}
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
const mode = (statSync(outFile).mode & 0o777).toString(8);
console.log('wrote ' + outFile + ' (' + width + 'x' + height + ', ' + bytes.length + ' bytes, sha256 ' + sum + ', mode ' + mode + ')');
