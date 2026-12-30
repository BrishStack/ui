import { variants } from '@brishstack/css/merge';

export const choices = {
  size: { sm: 'size-7 text-[0.6875rem]', md: 'size-9 text-[0.8125rem]', lg: 'size-12 text-base' },
  tone: {
    neutral: 'bg-soft text-ink',
    success: 'bg-success-soft text-success-text',
    warning: 'bg-warning-soft text-warning-text',
    danger: 'bg-danger-soft text-danger-text',
    info: 'bg-info-soft text-info-text',
  },
};

export const avatarClass = variants({
  base: 'relative inline-grid shrink-0 place-items-center rounded-full leading-none font-semibold select-none [&_svg]:size-1/2',
  variants: choices,
  defaultVariants: { size: 'md', tone: 'neutral' },
});

export const image = 'absolute inset-0 size-full rounded-full object-cover';

export const fallback = 'contents';

export const status =
  'absolute end-0 bottom-0 size-1/4 min-h-2 min-w-2 rounded-full bg-success-text ring-2 ring-canvas';
