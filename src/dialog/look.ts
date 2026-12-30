import { variants } from '@brishstack/css/merge';

export const choices = { size: { sm: 'max-w-sm', md: 'max-w-lg', lg: 'max-w-2xl' } };

export const contentClass = variants({
  // It belongs to the whole page, not to one control, so no corner points.
  base: 'inset-0 m-auto h-fit max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] rounded-panel data-[state=closed]:animate-[ui-rise-out_120ms_ease-in] data-[state=open]:animate-[ui-rise-in_160ms_ease-out]',
  variants: choices,
  defaultVariants: { size: 'md' },
});

export const title = 'pe-8 font-heading text-lg leading-snug font-semibold';

export const description = '-mt-2 text-quiet';

// The negative margin leaves room for the focus outline of a control at the edge.
export const body = '-m-1 grid min-h-0 gap-4 overflow-y-auto p-1';

export const footer = 'flex shrink-0 flex-wrap justify-end gap-2.5';
