import { box, around, typed } from '../../internal/control.js';

export const root = `${box} ${around} flex cursor-text items-center gap-2 px-3 text-sm`;

export const input = `${typed} min-w-0 flex-1 self-stretch border-0 bg-transparent p-0 outline-none disabled:cursor-not-allowed`;

export const addon = 'flex shrink-0 items-center text-sm text-quiet [&_svg]:size-4.5 [&_svg]:shrink-0';
