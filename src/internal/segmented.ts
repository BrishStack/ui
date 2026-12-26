import { around, box } from './control.js';

/** The small inputs of a date or a time. One that is still empty shows a line to fill in. */
export const parts = [
  'inline-flex items-center whitespace-pre tabular-nums',
  '[&_[data-segment]:not([data-segment=year])]:min-w-[2.4ch] [&_[data-segment]]:rounded-[4px] [&_[data-segment]]:bg-transparent [&_[data-segment]]:px-px [&_[data-segment]]:text-center [&_[data-segment]]:caret-transparent [&_[data-segment]]:outline-none [&_[data-segment]]:[field-sizing:content]',
  '[&_[data-segment=year]]:min-w-[4.4ch] [&_[data-segment]:focus]:bg-primary [&_[data-segment]:focus]:text-on-primary',
  '[&_[data-placeholder]:not(:focus)]:rounded-none [&_[data-placeholder]:not(:focus)]:shadow-[inset_0_-1px_var(--color-edge)]',
].join(' ');

/** The field around them. */
export const partsBox = `${box} ${around} relative flex flex-wrap items-center gap-x-2 px-3 py-1 text-base sm:text-sm`;
