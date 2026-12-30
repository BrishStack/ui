import { variants } from '@brishstack/css/merge';

export const choices = {
  variant: {
    neutral: '',
    primary: 'badge-primary',
    outline: 'badge-outline',
    success: 'bg-success-soft text-success-text',
    warning: 'bg-warning-soft text-warning-text',
    danger: 'bg-danger-soft text-danger-text',
    info: 'bg-info-soft text-info-text',
  },
};

export const badgeClass = variants({
  base: 'badge max-w-full whitespace-normal text-[0.8125rem] [&_svg]:size-3.5 [&_svg]:shrink-0',
  variants: choices,
});
