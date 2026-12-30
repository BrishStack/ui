import { variants } from '@brishstack/css/merge';

export const choices = {
  variant: {
    primary: 'btn-primary',
    // With a fill of its own, the hover of `btn-outline` would never show.
    outline: 'btn-outline bg-surface hover:bg-soft',
    soft: '',
    ghost: 'btn-ghost',
    danger: 'btn-danger',
  },
  size: {
    sm: 'min-h-(--ui-control-sm) px-3',
    md: 'min-h-(--ui-control) px-3.5',
    lg: 'min-h-(--ui-control-lg) px-4.5 text-base',
  },
};

/** The classes of a button, for an element that is not one. */
export const buttonClass = variants({
  // One line, until the text is wider than the space there is. Busy, it keeps its size and its name, and only its
  // spinner shows: the fill of the text is clear, not its colour, which the spinner is drawn in.
  base: 'btn relative max-w-full shrink-0 py-1 whitespace-normal font-[550] aria-disabled:cursor-not-allowed aria-disabled:opacity-60 [&_svg]:size-4.5 [&_svg]:shrink-0 aria-busy:[-webkit-text-fill-color:transparent] [&[aria-busy=true]>:not([data-part=spinner])]:opacity-0',
  variants: choices,
  defaultVariants: { variant: 'outline', size: 'md' },
});

export const spinner = 'absolute inset-0 m-auto';
