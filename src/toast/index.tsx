import { bx, type VariantProps, variants } from '@brishstack/css/merge';
import { AlertCircleIcon, AlertTriangleIcon, CheckCircleIcon, CloseIcon, InfoIcon } from '@brishstack/icons/jsx';
import { type Accessor, type Renderable, Show, splitProps } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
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
export type ToasterApi = ReturnType<typeof createToaster>;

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

const looks = {
  placement: {
    'top-start': 'top-4 start-4',
    top: 'inset-x-0 top-4 mx-auto',
    'top-end': 'top-4 end-4',
    'bottom-start': 'bottom-[max(1rem,env(safe-area-inset-bottom))] start-4',
    bottom: 'inset-x-0 bottom-[max(1rem,env(safe-area-inset-bottom))] mx-auto',
    'bottom-end': 'bottom-[max(1rem,env(safe-area-inset-bottom))] end-4',
  },
};
const toasterClass = variants({
  // Only the toasts take the pointer: what is between them stays usable.
  base: 'pointer-events-none fixed z-60 w-[calc(100%-2rem)] max-w-sm outline-none [&>ol]:grid [&>ol]:grid-cols-1 [&>ol]:gap-2.5',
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
  const [own, rest] = splitProps(props, ['toaster', 'label', 'labels', 'placement', 'class', 'children']);
  return (
    <Primitive.Viewport
      {...rest}
      toaster={own.toaster as never}
      label={own.label ?? 'Notifications'}
      class={toasterClass({ placement: own.placement, class: own.class })}
    >
      {(toast) => own.children?.(toast) ?? <Toast toast={toast} labels={own.labels} />}
    </Primitive.Viewport>
  );
}
export type { ToasterOptions };
