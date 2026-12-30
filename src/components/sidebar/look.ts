import { place } from '../../internal/current.js';

export const group = 'grid grid-cols-1 gap-0.75';

export const groupTitle = 'px-2.5 py-1 text-xs font-semibold text-quiet';

export const groupList = 'grid grid-cols-1 gap-0.75';

export const item = 'min-w-0';

export const link = `${place} flex min-h-8.5 min-w-0 items-center gap-2.5 px-2.5 py-1 aria-[current=page]:font-semibold`;

export const root =
  'flex w-60 max-w-full min-w-0 flex-col gap-3 overflow-y-auto rounded-panel border border-line bg-surface p-3 text-sm text-ink';

export const header = 'flex items-center gap-2.5 px-2.5 py-0.5 text-base font-semibold';

export const badge = 'ms-auto text-[0.8125rem] font-normal tabular-nums';

export const footer = 'mt-auto flex items-center gap-2.5 px-2.5 pt-2';
