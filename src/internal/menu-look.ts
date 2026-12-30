import { list, fade } from './pointing.js';
import { row, focused } from './row.js';

export const content = `${list} ${fade} max-h-[calc(100dvh-1rem)] min-w-44`;

export const danger = 'text-danger-text';

export const subTrigger = `${row} ${focused} data-[state=open]:bg-soft`;

export const subIcon = 'ms-auto text-quiet rtl:-scale-x-100';

export const label = 'px-2.5 pt-2 pb-1 text-xs font-semibold text-quiet';

export const separator = 'mx-2 my-1.25 border-t border-line';

export const shortcut = 'ms-auto';
