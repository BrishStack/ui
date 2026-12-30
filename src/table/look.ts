// `relative` keeps what is out of the flow, such as words for screen readers only, inside it.
export const root =
  'relative w-full min-w-0 overflow-x-auto rounded-panel border border-line bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring';

export const table = 'w-full border-collapse text-sm text-ink tabular-nums';

// The background is a layer that runs 1px into the next cell: side by side, browsers leave a hairline.
export const headCell =
  'relative isolate bg-soft px-4 py-2.5 text-start text-[0.8125rem] font-[550] whitespace-nowrap text-quiet before:absolute before:inset-0 before:-z-1 before:bg-inherit not-last:before:-end-px';

export const caption = 'caption-bottom px-4 py-2.5 text-start text-[0.8125rem] text-quiet';

export const body = '[&>tr]:not-first:border-t';

export const footer = 'border-t border-line font-semibold';

export const row = 'border-line data-selected:bg-soft';

export const cell = 'px-4 py-2.5';
