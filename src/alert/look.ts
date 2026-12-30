import { variants } from '@brishstack/css/merge';

export const choices = {
  variant: {
    info: 'bg-info-soft text-info-text',
    success: 'bg-success-soft text-success-text',
    warning: 'bg-warning-soft text-warning-text',
    danger: 'bg-danger-soft text-danger-text',
  },
};

export const alertClass = variants({
  base: 'flex w-full gap-2.5 rounded-control px-3.5 py-3 text-sm [&>svg]:mt-px [&>svg]:size-4.5 [&>svg]:shrink-0',
  variants: choices,
  defaultVariants: { variant: 'info' },
});

export const words = 'grid min-w-0 flex-1 gap-0.5';

export const title = 'font-semibold';
