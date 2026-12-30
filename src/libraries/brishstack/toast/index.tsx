import { bx, type VariantProps } from '@brishstack/css/merge';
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
import * as look from '../../../components/toast/look.js';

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
  info: () => <InfoIcon class={look.info} />,
  success: () => <CheckCircleIcon class={look.success} />,
  warning: () => <AlertTriangleIcon class={look.warning} />,
  danger: () => <AlertCircleIcon class={look.danger} />,
};

export type ToastProps = PartProps<'li'> & { toast: ToastData; labels?: { close?: string | undefined } | undefined };

/** One toast. `Toaster` shows it for you; use it to change its look. */
export function Toast(props: ToastProps): Renderable {
  const [own, rest] = splitProps(props, ['toast', 'labels', 'class']);
  const { toast } = own;
  return (
    <Primitive.Root {...rest} toast={toast} class={bx(look.root, own.class)}>
      {toast.variant ? icons[toast.variant]() : null}
      <div class={look.words}>
        <Show when={toast.title}>
          <Primitive.Title class={look.title}>{toast.title}</Primitive.Title>
        </Show>
        <Show when={toast.description}>
          <Primitive.Description class={look.description}>{toast.description}</Primitive.Description>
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

export type ToasterProps = Omit<PartProps<'div'>, 'children'> &
  Omit<VariantProps<typeof look.choices>, 'class' | 'className'> & {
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
      class={look.toasterClass({ placement: own.placement, class: own.class })}
    >
      {(toast) => own.children?.(toast) ?? <Toast toast={toast} labels={own.labels} />}
    </Primitive.Viewport>
  );
}
export type { ToasterOptions };
