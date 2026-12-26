/**
 * A panel's pointed corner: the one nearest the control that opened it. It follows `data-placement`,
 * so it moves when the panel flips. A centred panel has no nearest corner and stays round.
 */
export const pointing = [
  'rounded-panel',
  'data-[placement=bottom-start]:rounded-ss-[min(var(--radius-panel),calc(var(--radius-corner)_+_max(0px,var(--radius-corner)_-_var(--radius-control)_+_0.01px)*9999))] data-[placement=bottom-end]:rounded-se-[min(var(--radius-panel),calc(var(--radius-corner)_+_max(0px,var(--radius-corner)_-_var(--radius-control)_+_0.01px)*9999))]',
  'data-[placement=top-start]:rounded-es-[min(var(--radius-panel),calc(var(--radius-corner)_+_max(0px,var(--radius-corner)_-_var(--radius-control)_+_0.01px)*9999))] data-[placement=top-end]:rounded-ee-[min(var(--radius-panel),calc(var(--radius-corner)_+_max(0px,var(--radius-corner)_-_var(--radius-control)_+_0.01px)*9999))]',
  // `left` and `right` are sides of the screen, whichever way the text runs.
  'data-[placement=right-start]:rounded-tl-[min(var(--radius-panel),calc(var(--radius-corner)_+_max(0px,var(--radius-corner)_-_var(--radius-control)_+_0.01px)*9999))] data-[placement=right-end]:rounded-bl-[min(var(--radius-panel),calc(var(--radius-corner)_+_max(0px,var(--radius-corner)_-_var(--radius-control)_+_0.01px)*9999))]',
  'data-[placement=left-start]:rounded-tr-[min(var(--radius-panel),calc(var(--radius-corner)_+_max(0px,var(--radius-corner)_-_var(--radius-control)_+_0.01px)*9999))] data-[placement=left-end]:rounded-br-[min(var(--radius-panel),calc(var(--radius-corner)_+_max(0px,var(--radius-corner)_-_var(--radius-control)_+_0.01px)*9999))]',
].join(' ');

/** A panel that floats over the page: menus, lists, popovers. */
export const panel = `${pointing} border border-line bg-surface text-ink text-sm shadow-xl outline-none`;

/** How a panel comes and goes. */
export const fade =
  'data-[state=closed]:pointer-events-none data-[state=closed]:animate-[ui-fade-out_80ms_ease-in] data-[state=open]:animate-[ui-fade-in_120ms_ease-out] motion-reduce:animate-none!';

/** A panel of rows: at least as wide as its control, never wider than the screen, and it scrolls. */
export const list = `${panel} z-50 min-w-[max(8rem,var(--anchor-width,0px))] max-w-[calc(100vw-1rem)] overflow-y-auto p-1.5`;
