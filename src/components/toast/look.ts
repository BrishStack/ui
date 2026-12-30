import { variants } from '@brishstack/css/merge';

// The newest is at the edge of the screen, and at rest the others are a stack behind it: as high as it, without their
// words. The pointer or the focus, which also stop the time, spread them out.
export const fromTop =
  '[--ui-behind:1] [&>ol]:flex-col-reverse [&:not([data-spread])>ol>li:nth-last-child(n+2)]:origin-bottom';

export const stack = [
  '[&>ol]:relative [&>ol]:flex [&>ol]:flex-col [&>ol]:gap-2.5',
  '[&>ol>li]:relative [&>ol>li]:transition-[translate,scale,opacity] [&>ol>li]:duration-200 [&>ol>li]:motion-reduce:transition-none',
  '[&>ol>li>div>*]:transition-opacity [&>ol>li>div>*]:duration-200 [&>ol>li>div>*]:motion-reduce:transition-none',
  // Between two toasts the pointer does not leave them.
  "[&>ol>li]:after:absolute [&>ol>li]:after:inset-x-0 [&>ol>li]:after:top-full [&>ol>li]:after:h-2.5 [&>ol>li]:after:content-['']",
  '[&:not([data-spread])>ol>li:nth-last-child(n+2)]:absolute [&:not([data-spread])>ol>li:nth-last-child(n+2)]:inset-0 [&:not([data-spread])>ol>li:nth-last-child(n+2)]:origin-top [&:not([data-spread])>ol>li:nth-last-child(n+2)]:overflow-hidden',
  '[&:not([data-spread])>ol>li:nth-last-child(n+2)>div>*]:opacity-0',
  '[&:not([data-spread])>ol>li:nth-last-child(2)]:scale-95 [&:not([data-spread])>ol>li:nth-last-child(2)]:translate-y-[calc(var(--ui-behind)*0.625rem)]',
  '[&:not([data-spread])>ol>li:nth-last-child(n+3)]:scale-90 [&:not([data-spread])>ol>li:nth-last-child(n+3)]:translate-y-[calc(var(--ui-behind)*1.25rem)]',
  '[&:not([data-spread])>ol>li:nth-last-child(n+4)]:opacity-0',
].join(' ');

export const choices = {
  placement: {
    'top-start': `top-4 start-4 ${fromTop}`,
    top: `inset-x-0 top-4 mx-auto ${fromTop}`,
    'top-end': `top-4 end-4 ${fromTop}`,
    'bottom-start': 'bottom-[max(1rem,env(safe-area-inset-bottom))] start-4',
    bottom: 'inset-x-0 bottom-[max(1rem,env(safe-area-inset-bottom))] mx-auto',
    'bottom-end': 'bottom-[max(1rem,env(safe-area-inset-bottom))] end-4',
  },
};

export const toasterClass = variants({
  // Only the toasts take the pointer: what is between them stays usable.
  base: `pointer-events-none fixed z-60 w-[calc(100%-2rem)] max-w-sm outline-none [--ui-behind:-1] ${stack}`,
  variants: choices,
  defaultVariants: { placement: 'bottom-end' },
});

export const info = 'size-4.5 shrink-0 text-info-text';

export const success = 'size-4.5 shrink-0 text-success-text';

export const warning = 'size-4.5 shrink-0 text-warning-text';

export const danger = 'size-4.5 shrink-0 text-danger-text';

export const root =
  'pointer-events-auto flex items-center gap-2.75 rounded-panel border border-line bg-surface py-2.5 ps-3.5 pe-2.5 text-sm text-ink shadow-xl outline-offset-2 focus-visible:outline-2 focus-visible:outline-ring animate-[ui-rise-in_160ms_ease-out] motion-reduce:animate-none!';

export const words = 'grid min-w-0 flex-1 gap-0.5 wrap-anywhere';

export const title = 'font-semibold';

export const description = 'text-quiet';
