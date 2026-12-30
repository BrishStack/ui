import { box, typed, off } from '../../internal/control.js';
import { list, fade } from '../../internal/pointing.js';
import { row } from '../../internal/row.js';

export const field = 'relative block w-full min-w-0';

export const input2 = `${box} ${typed} ${off} py-1 ps-3 pe-9`;

export const fieldIcon = 'pointer-events-none absolute end-3 top-1/2 size-4.5 -translate-y-1/2 text-quiet';

export const content = `${list} ${fade} max-h-80`;

export const empty = 'px-2.5 py-1.75 text-quiet';

export const match = 'bg-transparent font-bold text-primary-text underline underline-offset-3';

export const item = `${row} data-highlighted:bg-soft data-highlighted:inset-ring data-highlighted:inset-ring-edge aria-selected:rounded-ee-[min(var(--radius-row),calc(var(--radius-corner)_+_max(0px,var(--radius-corner)_-_var(--radius-control)_+_0.01px)*9999))] aria-selected:font-semibold`;

export const itemText = 'min-w-0 flex-1';

export const itemIcon = 'invisible text-primary-text group-aria-selected:visible';
