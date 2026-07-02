import { rm } from 'node:fs/promises';
import path from 'node:path';

const targets = [
  path.join(process.cwd(), '.next'),
  path.join(process.cwd(), 'tsconfig.tsbuildinfo')
];

await Promise.all(targets.map((target) => rm(target, { recursive: true, force: true })));
