import { place } from '../../internal/current.js';

export const entry = `${place} inline-flex min-h-9 items-center gap-1.5 px-3 font-[550]`;

export const root = 'relative w-full min-w-0 text-sm text-ink';

export const list = 'flex flex-wrap items-center gap-1.5';

export const item = 'sm:relative';

export const trigger = `${entry} group cursor-pointer data-[state=open]:rounded-ee-corner data-[state=open]:bg-soft`;

export const triggerIcon =
  'transition-transform duration-150 group-data-[state=open]:rotate-180 motion-reduce:transition-none';

export const content =
  'absolute start-0 top-full z-50 mt-1.5 grid w-full animate-[ui-fade-in_120ms_ease-out] gap-1 rounded-panel rounded-ss-[min(var(--radius-panel),calc(var(--radius-corner)_+_max(0px,var(--radius-corner)_-_var(--radius-control)_+_0.01px)*9999))] border border-line bg-surface p-2 shadow-xl motion-reduce:animate-none! sm:w-max sm:max-w-[calc(100vw-1rem)]';

export const card = `${place} grid content-start gap-0.5 px-3 py-2.5`;

export const cardTitle = 'font-semibold';

export const cardText = 'text-[0.8125rem] text-quiet';
