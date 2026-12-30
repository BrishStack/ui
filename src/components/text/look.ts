import { variants } from '@brishstack/css/merge';

export const choices = {
  size: { sm: 'text-[0.8125rem]', md: 'text-sm', lg: 'text-base' },
  tone: {
    ink: 'text-ink',
    quiet: 'text-quiet',
    primary: 'text-primary-text',
    success: 'text-success-text',
    warning: 'text-warning-text',
    danger: 'text-danger-text',
    info: 'text-info-text',
  },
};

export const textClass = variants({
  base: 'max-w-prose leading-normal text-pretty',
  variants: choices,
  defaultVariants: { size: 'md', tone: 'ink' },
});
