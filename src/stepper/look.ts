export const root = 'flex w-full min-w-0 flex-col gap-3.5 text-sm sm:flex-row';

export const step =
  'group flex min-w-0 flex-1 gap-2.75 border-t-3 border-line pt-3 data-[state=done]:border-primary data-[state=now]:border-primary';

export const mark =
  'grid size-7 shrink-0 place-items-center rounded-[0.875rem] border border-edge font-semibold tabular-nums group-data-[state=done]:border-transparent group-data-[state=done]:bg-soft group-data-[state=done]:text-primary-text group-data-[state=now]:rounded-ee-[min(0.875rem,calc(var(--radius-corner)_+_max(0px,var(--radius-corner)_-_var(--radius-control)_+_0.01px)*9999))] group-data-[state=now]:border-primary group-data-[state=now]:bg-primary group-data-[state=now]:text-on-primary';

export const check = 'size-4';

export const words = 'grid min-w-0 content-start pt-1';

export const title = 'font-semibold';

export const description = 'text-[0.8125rem] text-quiet';
