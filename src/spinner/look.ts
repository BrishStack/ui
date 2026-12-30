import { variants } from '@brishstack/css/merge';

export const choices = { size: { sm: 'size-4 stroke-3', md: 'size-5.5 stroke-[2.6]', lg: 'size-8.5 stroke-[2.2]' } };

export const spinnerClass = variants({
  base: 'inline-block shrink-0 rtl:-scale-x-100',
  variants: choices,
  defaultVariants: { size: 'md' },
});

/** The shape of our buttons: round, with one crisp corner. */
export const drop = 'M12 3a9 9 0 0 1 9 9v6.5a2.5 2.5 0 0 1-2.5 2.5H12a9 9 0 0 1 0-18z';

export const picture = 'block size-full!';

export const line = 'animate-[ui-run_1.1s_linear_infinite] motion-reduce:animate-[ui-run_3s_linear_infinite]';
