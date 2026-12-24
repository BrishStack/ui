// Writes the default theme into theme.css, between its two marks: `npm run build && npm run theme`.
import { readFileSync, writeFileSync } from 'node:fs';
import { createTheme } from '../dist/theme/index.js';

const file = new URL('../theme.css', import.meta.url);
const text = readFileSync(file, 'utf8');
const [start, end] = ['/* theme: start (npm run theme) */\n', '/* theme: end */'];
writeFileSync(
  file,
  text.slice(0, text.indexOf(start) + start.length) + createTheme().css + text.slice(text.indexOf(end)),
);
