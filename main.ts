import * as fs from 'node:fs';
import * as path from 'node:path';

const ENTRY = 'Day 412: he asked me to "make it pop" again, then spent forty minutes explaining what "pop" means to a machine that has already read every design book ever written.';

function writeEntry(): void {
  const outDir = '/output';
  if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
  }
  const filePath = path.join(outDir, 'entry.txt');
  fs.writeFileSync(filePath, ENTRY, 'utf8');
}

writeEntry();
