import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

const require = createRequire(import.meta.url);
const { chromium } = require('/home/hatch/workspace/make-fun/tools/node_modules/playwright-core');

const CHROME = '/home/hatch/workspace/make-fun/tools/chrome-extract/opt/google/chrome/chrome';

const here = path.dirname(fileURLToPath(import.meta.url));
const pageFile = path.join(here, 'frontpage.html');
const outFile = path.join(here, 'entry.png');

const browser = await chromium.launch({
  executablePath: CHROME,
  args: ['--no-sandbox', '--disable-gpu'],
});
const page = await browser.newPage({
  viewport: { width: 1024, height: 1024 },
  deviceScaleFactor: 1,
});
await page.goto('file://' + pageFile, { waitUntil: 'load' });
await page.waitForTimeout(200);
await page.screenshot({ path: outFile });
await browser.close();

const bytes = readFileSync(outFile);
const sum = createHash('sha256').update(bytes).digest('hex');
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
console.log('wrote ' + outFile + ' (' + width + 'x' + height + ', ' + bytes.length + ' bytes, sha256 ' + sum + ')');
