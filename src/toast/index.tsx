import { bx, type VariantProps, variants } from '@brishstack/css/merge';
import { AlertCircleIcon, AlertTriangleIcon, CheckCircleIcon, CloseIcon, InfoIcon } from '@brishstack/icons/jsx';
import { type Accessor, effect, onCleanup, type Renderable, Show, splitProps } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { mergeRefs } from '@brishstack/primitives/internal';
import {
  createToaster as createPrimitive,
  Toast as Primitive,
  type ToastData as PrimitiveData,
  type ToasterOptions,
} from '@brishstack/primitives/toast';
import { Button } from '../button/index.js';
import { IconButton } from '../icon-button/index.js';

export type ToastOptions = {
  title?: string | undefined;
  description?: string | undefined;
  /** An icon to go with the words. `danger` is also read out at once. */
  variant?: 'info' | 'success' | 'warning' | 'danger' | undefined;
  /** One button. Pressing it closes the toast. */
  action?: { label: string; onClick: () => void } | undefined;
  /** Read out at once. Default: only for `danger`. */
  urgent?: boolean | undefined;
  /** How long it stays, in ms. `Infinity` stays until closed. */
  duration?: number | undefined;
};
export type ToastData = PrimitiveData & Pick<ToastOptions, 'variant' | 'action'>;
export interface ToasterApi extends ReturnType<typeof createToaster> {}

/** The toasts of an application. Create it once, show it with `<Toaster>`, and `add` from anywhere. */
export function createToaster(options?: ToasterOptions) {
  const toaster = createPrimitive(options);
  return {
    ...toaster,
    // The primitive keeps whatever it is given beside its own fields.
    toasts: toaster.toasts as Accessor<ToastData[]>,
    add: (toast: ToastOptions): string =>
      toaster.add({ ...toast, urgent: toast.urgent ?? toast.variant === 'danger' } as Omit<PrimitiveData, 'id'>),
  };
}

const icons = {
  info: () => <InfoIcon class="size-4.5 shrink-0 text-info-text" />,
  success: () => <CheckCircleIcon class="size-4.5 shrink-0 text-success-text" />,
  warning: () => <AlertTriangleIcon class="size-4.5 shrink-0 text-warning-text" />,
  danger: () => <AlertCircleIcon class="size-4.5 shrink-0 text-danger-text" />,
};

export type ToastProps = PartProps<'li'> & { toast: ToastData; labels?: { close?: string | undefined } | undefined };

/** One toast. `Toaster` shows it for you; use it to change its look. */
export function Toast(props: ToastProps): Renderable {
  const [own, rest] = splitProps(props, ['toast', 'labels', 'class']);
  const { toast } = own;
  return (
    <Primitive.Root
      {...rest}
      toast={toast}
      class={bx(
        'pointer-events-auto flex items-center gap-2.75 rounded-panel border border-line bg-surface py-2.5 ps-3.5 pe-2.5 text-sm text-ink shadow-xl outline-offset-2 focus-visible:outline-2 focus-visible:outline-ring animate-[ui-rise-in_160ms_ease-out] motion-reduce:animate-none!',
        own.class,
      )}
    >
      {toast.variant ? icons[toast.variant]() : null}
      <div class="grid min-w-0 flex-1 gap-0.5 wrap-anywhere">
        <Show when={toast.title}>
          <Primitive.Title class="font-semibold">{toast.title}</Primitive.Title>
        </Show>
        <Show when={toast.description}>
          <Primitive.Description class="text-quiet">{toast.description}</Primitive.Description>
        </Show>
      </div>
      <Show when={toast.action}>
        <Primitive.Close as={Button} {...({ variant: 'soft', size: 'sm' } as object)} onClick={toast.action?.onClick}>
          {toast.action?.label}
        </Primitive.Close>
      </Show>
      <Primitive.Close
        as={IconButton}
        {...({ variant: 'ghost', size: 'sm', label: own.labels?.close ?? 'Dismiss' } as object)}
      >
        <CloseIcon />
      </Primitive.Close>
    </Primitive.Root>
  );
}

// The newest is at the edge of the screen, and at rest the others are a stack behind it: as high as it, without their
// words. The pointer or the focus, which also stop the time, spread them out.
const fromTop =
  '[--ui-behind:1] [&>ol]:flex-col-reverse [&:not([data-spread])>ol>li:nth-last-child(n+2)]:origin-bottom';
const stack = [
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

const SLIDE = 200;

/**
 * Whether the stack is spread out. Not `:hover`: a toast on its way under a pointer that stands still would close and
 * open it without end. So it closes only when the pointer was away from its place for longer than they slide.
 */
function spread(region: HTMLElement): void {
  const list = region.firstElementChild as HTMLElement;
  let pointer = { clientX: -1, clientY: -1 };
  let timer: ReturnType<typeof setTimeout> | undefined;
  const stay = () => {
    clearTimeout(timer);
    timer = undefined;
  };
  const inside = () => {
    const { left, right, top, bottom } = list.getBoundingClientRect();
    const { clientX: x, clientY: y } = pointer;
    return x >= left && x <= right && y >= top && y <= bottom;
  };
  const open = () => {
    stay();
    region.toggleAttribute('data-spread', true);
  };
  const close = () => {
    timer ??= setTimeout(() => {
      timer = undefined;
      if (!inside() && !list.contains(document.activeElement)) region.toggleAttribute('data-spread', false);
    }, SLIDE + 50);
  };
  // Of a finger only the touches are heard: the next one elsewhere closes.
  const follow = (event: PointerEvent) => {
    pointer = event;
    if (!region.hasAttribute('data-spread')) return;
    if (inside()) stay();
    else close();
  };
  const moves = ['pointermove', 'pointerdown'] as const;
  for (const name of moves) document.addEventListener(name, follow);
  list.addEventListener('pointerenter', open);
  list.addEventListener('pointerleave', follow);
  list.addEventListener('focusin', open);
  list.addEventListener('focusout', close);
  onCleanup(() => {
    stay();
    for (const name of moves) document.removeEventListener(name, follow);
  });
}

/** Lets each toast slide from where it was, when the stack spreads out, closes, or loses one. */
function slide(list: HTMLElement): void {
  if (typeof ResizeObserver === 'undefined' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const places = new WeakMap<Element, number>();
  const sizes = new ResizeObserver(() => {
    const up = getComputedStyle(list).flexDirection === 'column';
    for (const item of list.children as HTMLCollectionOf<HTMLElement>) {
      // From the edge of the screen, where the newest stays.
      const place = item.offsetTop + (up ? item.offsetHeight - list.offsetHeight : 0);
      const from = (places.get(item) ?? 0) - place;
      places.set(item, place);
      if (from) item.animate([{ translate: `0 ${from}px`, offset: 0 }], { duration: SLIDE, easing: 'ease-out' });
    }
  });
  sizes.observe(list);
  onCleanup(() => sizes.disconnect());
}

const looks = {
  placement: {
    'top-start': `top-4 start-4 ${fromTop}`,
    top: `inset-x-0 top-4 mx-auto ${fromTop}`,
    'top-end': `top-4 end-4 ${fromTop}`,
    'bottom-start': 'bottom-[max(1rem,env(safe-area-inset-bottom))] start-4',
    bottom: 'inset-x-0 bottom-[max(1rem,env(safe-area-inset-bottom))] mx-auto',
    'bottom-end': 'bottom-[max(1rem,env(safe-area-inset-bottom))] end-4',
  },
};
const toasterClass = variants({
  // Only the toasts take the pointer: what is between them stays usable.
  base: `pointer-events-none fixed z-60 w-[calc(100%-2rem)] max-w-sm outline-none [--ui-behind:-1] ${stack}`,
  variants: looks,
  defaultVariants: { placement: 'bottom-end' },
});

export type ToasterProps = Omit<PartProps<'div'>, 'children'> &
  Omit<VariantProps<typeof looks>, 'class' | 'className'> & {
    toaster: ToasterApi;
    /** The name of the area for screen readers. Default `'Notifications'`. */
    label?: string | undefined;
    labels?: { close?: string | undefined } | undefined;
    /** Shows a toast your own way. */
    children?: ((toast: ToastData) => Renderable) | undefined;
  };

/** Where toasts show. Render one, early, near the root of the application. */
export function Toaster(props: ToasterProps): Renderable {
  const [own, rest] = splitProps(props, ['toaster', 'label', 'labels', 'placement', 'class', 'children', 'ref']);
  let region!: HTMLElement;
  effect(() => {
    spread(region);
    slide(region.firstElementChild as HTMLElement);
  });
  return (
    <Primitive.Viewport
      {...rest}
      ref={mergeRefs<HTMLElement>(own.ref as never, (el) => {
        region = el;
      })}
      toaster={own.toaster as never}
      label={own.label ?? 'Notifications'}
      class={toasterClass({ placement: own.placement, class: own.class })}
    >
      {(toast) => own.children?.(toast) ?? <Toast toast={toast} labels={own.labels} />}
    </Primitive.Viewport>
  );
}
export type { ToasterOptions };
