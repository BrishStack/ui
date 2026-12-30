import { box, off } from '../../internal/control.js';
import { list } from '../../internal/pointing.js';
import { row, focused, chosen } from '../../internal/row.js';

export const trigger = `${box} ${off} flex items-center gap-2 px-3 py-1 text-start text-sm data-placeholder:text-quiet`;

export const value = 'min-w-0 flex-1 truncate';

export const icon = 'size-4.5 shrink-0 text-quiet';

export const content = `${list} max-h-80 data-[state=open]:animate-[ui-fade-in_120ms_ease-out] motion-reduce:animate-none!`;

export const item = `${row} ${focused} ${chosen} hover:bg-soft`;

export const itemText = 'min-w-0 flex-1';
