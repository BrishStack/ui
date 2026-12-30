export const root = 'grid w-full gap-2.5 data-[orientation=horizontal]:grid-flow-col';

export const item =
  'group relative flex min-w-0 cursor-pointer items-start gap-3 rounded-control bg-surface text-start text-sm text-ink outline-offset-2 focus-visible:outline-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50';

export const plain = 'bg-transparent py-0.5';

export const card =
  'border border-edge px-3 py-2.5 hover:bg-soft data-[state=checked]:rounded-ee-corner data-[state=checked]:border-primary data-[state=checked]:inset-ring data-[state=checked]:inset-ring-primary';

export const circle =
  'grid size-5 shrink-0 place-items-center rounded-[0.625rem] border border-edge bg-surface group-data-[state=checked]:rounded-ee-[min(0.625rem,calc(var(--radius-corner)_+_max(0px,var(--radius-corner)_-_var(--radius-control)_+_0.01px)*9999))] group-data-[state=checked]:border-primary group-data-[state=checked]:bg-primary';

export const dot = 'size-2 rounded-full bg-on-primary forced-colors:border-4';

export const words = 'grid min-w-0';

export const title = 'font-semibold';

export const description = 'text-[0.8125rem] text-quiet';
