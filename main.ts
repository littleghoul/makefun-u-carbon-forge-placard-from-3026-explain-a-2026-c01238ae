import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outputDir) throw new Error('Set MAKEFUN_OUTPUT_DIR to the output directory.');

const placard = 'This robotic vacuum (2026) collected loose fibres in a bin and, where the fibres were still attached to a rug, collected the rug around its brush.';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), placard, 'utf8');
