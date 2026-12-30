import { variants } from '@brishstack/css/merge';

export const choices = {
  side: {
    start:
      'inset-y-0 start-0 w-96 max-w-[calc(100%-3rem)] rounded-e-panel border-y-0 border-s-0 [--ui-from:-100%_0] rtl:[--ui-from:100%_0]',
    end: 'inset-y-0 end-0 w-96 max-w-[calc(100%-3rem)] rounded-s-panel border-y-0 border-e-0 [--ui-from:100%_0] rtl:[--ui-from:-100%_0]',
    top: 'inset-x-0 top-0 max-h-[calc(100dvh-3rem)] rounded-b-panel border-x-0 border-t-0 [--ui-from:0_-100%]',
    bottom: 'inset-x-0 bottom-0 max-h-[calc(100dvh-3rem)] rounded-t-panel border-x-0 border-b-0 [--ui-from:0_100%]',
  },
};

export const contentClass = variants({
  base: 'data-[state=closed]:animate-[ui-slide-out_160ms_ease-in] data-[state=open]:animate-[ui-slide-in_220ms_ease-out]',
  variants: choices,
  defaultVariants: { side: 'end' },
});
