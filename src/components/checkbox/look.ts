import { choice } from '../../internal/control.js';

export const root =
  'group relative grid size-5 shrink-0 cursor-pointer place-items-center rounded-[min(6px,var(--radius-control))] border border-edge bg-surface p-0 text-on-primary outline-offset-2 after:absolute after:-inset-2 focus-visible:outline-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-danger data-[state=checked]:rounded-ee-[min(6px,var(--radius-corner))] data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=indeterminate]:rounded-ee-[min(6px,var(--radius-corner))] data-[state=indeterminate]:border-primary data-[state=indeterminate]:bg-primary';

export const indicator = 'absolute inset-0 grid place-items-center';

export const checked = 'size-4 stroke-[2.5] group-data-[state=indeterminate]:hidden';

export const mixed = 'hidden size-4 stroke-[2.5] group-data-[state=indeterminate]:block';

export const withText = `${choice} relative *:disabled:opacity-100`;

export const text = 'min-w-0';
