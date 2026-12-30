import { buttonClass } from '../button/look.js';

export const arrow = buttonClass({ size: 'sm', class: 'size-8.5 min-h-0 p-0 rtl:[&>svg]:-scale-x-100' });

export const root = 'grid w-full min-w-0 grid-cols-1 gap-3 text-sm text-ink';

export const viewport =
  'gap-2.5 rounded-panel [scrollbar-width:none] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring [&::-webkit-scrollbar]:hidden';

export const peek = 'scroll-px-[14%] px-[14%]';

export const controls = 'flex items-center justify-between gap-3';

export const dots =
  'flex min-w-0 flex-wrap justify-center gap-1.75 [&>span]:size-2 [&>span]:rounded-[0.25rem] [&>span]:bg-edge [&>span]:transition-[width] [&>span]:duration-150 motion-reduce:[&>span]:transition-none [&>[data-state=active]]:w-5.5 [&>[data-state=active]]:rounded-ee-[min(0.25rem,calc(var(--radius-corner)_+_max(0px,var(--radius-corner)_-_var(--radius-control)_+_0.01px)*9999))] [&>[data-state=active]]:bg-primary';

export const slide =
  'grid min-h-32 min-w-0 place-items-center overflow-hidden rounded-panel bg-soft [&>:is(img,video)]:size-full [&>:is(img,video)]:object-cover';
