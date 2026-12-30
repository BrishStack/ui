import { variants } from '@brishstack/css/merge';

export const choices = {
  size: {
    sm: 'text-base leading-snug',
    md: 'text-lg leading-snug',
    lg: 'text-2xl leading-tight',
    xl: 'text-3xl leading-tight',
  },
};

export const headingClass = variants({ base: 'font-heading font-[650] text-balance text-ink', variants: choices });
