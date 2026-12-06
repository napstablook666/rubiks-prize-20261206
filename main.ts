import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { solveSet } from './solver/solve.mjs';

const input = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const output = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const ids = readdirSync(input, { withFileTypes: true }).filter(entry => entry.isDirectory()).map(entry => entry.name).sort();
const cubes = ids.map(id => readFileSync(join(input, id, 'cube.txt'), 'utf8').trim());
const answers = solveSet(cubes);
for (let i = 0; i < ids.length; i++) {
  mkdirSync(join(output, ids[i]), { recursive: true });
  writeFileSync(join(output, ids[i], 'solution.txt'), answers[i] + '\n');
}
