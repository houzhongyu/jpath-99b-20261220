import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { join, dirname, basename, resolve } from 'node:path';
import process from 'node:process';

const INPUT = process.env.INPUT_DIR ?? '/input';
for (const name of existsSync(INPUT) ? readdirSync(INPUT).sort() : []) {
  const path = resolve(join(INPUT, name));
  const queue = readFileSync(path, 'utf8').trim().split('\n');
  const rows = queue.shift().split('.');
  const lines = queue.map((line) => JSON.stringify(rows.reduce((a, b) => a instanceof Object&&!(a instanceof Array) ? new Map(Object.entries(a)).get(b): null, JSON.parse(line)) ?? null));
  const out = resolve('output', basename(path, 'in') + 'out');
  writeFileSync(out, lines.join('\n') + '\n');
}