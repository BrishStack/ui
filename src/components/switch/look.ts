import { choice } from '../../internal/control.js';

export const root =
  'group inline-flex h-6 w-10 shrink-0 cursor-pointer items-center rounded-[0.75rem] border border-transparent bg-edge p-0.5 outline-offset-2 transition-colors focus-visible:outline-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:rounded-ee-[min(0.75rem,calc(var(--radius-corner)_+_max(0px,var(--radius-corner)_-_var(--radius-control)_+_0.01px)*9999))] data-[state=checked]:bg-primary motion-reduce:transition-none';

export const thumb =
  'size-4.5 rounded-[0.5625rem] bg-surface transition-transform group-data-[state=checked]:translate-x-4 group-data-[state=checked]:rounded-ee-[min(0.5625rem,calc(var(--radius-corner)_+_max(0px,var(--radius-corner)_-_var(--radius-control)_+_0.01px)*9999))] group-data-[state=checked]:bg-on-primary rtl:group-data-[state=checked]:-translate-x-4 motion-reduce:transition-none forced-colors:border';

export const withText = `${choice} relative flex justify-between *:disabled:opacity-100`;

export const text = 'min-w-0';
