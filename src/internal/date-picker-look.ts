import { panel, fade } from './pointing.js';
import { partsBox } from './segmented.js';

export const content = `${panel} ${fade} z-50 w-74 max-w-[calc(100vw-1rem)] p-3.5`;

export const field = `${partsBox} pe-10`;

export const button = 'absolute end-1 top-[calc(var(--ui-control)/2-1rem-1px)] size-8 min-h-0 p-0 text-quiet';
