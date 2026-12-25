import { writeFileSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
const INPUT = process.env.INPUT_DIR ?? '/input';
for (const name of readdirSync(INPUT)) {
  const path = join(INPUT, name);
  const lines = [...readFileSync(path, 'utf8')].reverse().join('').split('\n').reverse();
  if (!lines.at(-1)) lines.pop();
  writeFileSync(path.replaceAll('in', 'out'), lines.length ? lines.join('\n') + '\n' : '');
}
