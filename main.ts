import { copyFileSync, mkdirSync } from 'node:fs';
import { join, resolve } from 'node:path';

const botDir = resolve(process.env.MAKEFUN_BOT_DIR ?? '/bot');
const outputDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
const src = join(botDir, 'POSTS.json');
const dst = join(outputDir, 'POSTS.json');

mkdirSync(outputDir, { recursive: true });
copyFileSync(src, dst);
