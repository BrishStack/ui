import { typed } from '../../internal/control.js';
import { row } from '../../internal/row.js';

export const root =
  'flex w-full min-w-0 flex-col overflow-hidden rounded-panel border border-line bg-surface text-sm text-ink';

export const field =
  'flex shrink-0 items-center gap-2.5 border-b border-line px-3.5 has-[input:focus-visible]:border-primary';

export const fieldIcon = 'size-4.5 shrink-0 text-quiet';

export const input = `${typed} h-11 min-w-0 flex-1 bg-transparent outline-none`;

export const list = 'max-h-80 min-h-0 overflow-y-auto p-1.5';

export const group =
  'not-first:mt-1.5 [&>[data-command-heading]]:px-2.5 [&>[data-command-heading]]:py-1 [&>[data-command-heading]]:text-xs [&>[data-command-heading]]:font-semibold [&>[data-command-heading]]:text-quiet';

export const item = `${row} scroll-my-1.5 data-highlighted:rounded-ee-[min(var(--radius-row),calc(var(--radius-corner)_+_max(0px,var(--radius-corner)_-_var(--radius-control)_+_0.01px)*9999))] data-highlighted:bg-soft`;

export const empty = 'px-4 text-center text-quiet not-empty:py-6';
