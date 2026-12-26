/** One line of a menu or a list. */
export const row =
  'group flex min-h-9 cursor-default items-center gap-2.5 rounded-row px-2.5 py-1 outline-none select-none aria-disabled:opacity-50 [&_svg]:size-4.5 [&_svg]:shrink-0';

/** The row that has the focus, by keyboard or by pointing at it. */
export const focused =
  'focus:bg-soft focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring';

/** The row that is chosen. */
export const chosen =
  'data-[state=checked]:rounded-ee-[min(var(--radius-row),calc(var(--radius-corner)_+_max(0px,var(--radius-corner)_-_var(--radius-control)_+_0.01px)*9999))] data-[state=checked]:font-semibold';

/** Its check, which keeps its place while the row is not chosen. */
export const check = 'invisible ms-auto text-primary-text group-data-[state=checked]:visible';
