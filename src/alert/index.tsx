import { type VariantProps, variants } from '@brishstack/css/merge';
import { AlertCircleIcon, AlertTriangleIcon, CheckCircleIcon, InfoIcon } from '@brishstack/icons/jsx';
import { type Renderable, splitProps } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { styled } from '../internal/styled.js';

const looks = {
  variant: {
    info: 'bg-info-soft text-info-text',
    success: 'bg-success-soft text-success-text',
    warning: 'bg-warning-soft text-warning-text',
    danger: 'bg-danger-soft text-danger-text',
  },
};
const alertClass = variants({
  base: 'flex w-full gap-2.5 rounded-control px-3.5 py-3 text-sm [&>svg]:mt-px [&>svg]:size-4.5 [&>svg]:shrink-0',
  variants: looks,
  defaultVariants: { variant: 'info' },
});
const icons = {
  info: () => <InfoIcon />,
  success: () => <CheckCircleIcon />,
  warning: () => <AlertTriangleIcon />,
  danger: () => <AlertCircleIcon />,
};

export type AlertRootProps = PartProps<'div'> &
  Omit<VariantProps<typeof looks>, 'class' | 'className'> & {
    /** Instead of the icon that comes with the variant. `null` for none. */
    icon?: Renderable;
  };

/** Added to a page that is already open, a `danger` alert is read out at once, the others when it is quiet. */
function Root(props: AlertRootProps): Renderable {
  const [own, rest] = splitProps(props, ['variant', 'icon', 'class', 'children']);
  return (
    <div
      role={own.variant === 'danger' ? 'alert' : 'status'}
      {...rest}
      class={alertClass({ variant: own.variant, class: own.class })}
    >
      {own.icon === undefined ? icons[own.variant ?? 'info']() : own.icon}
      <div class="grid min-w-0 flex-1 gap-0.5">{own.children}</div>
    </div>
  );
}

/** A message that stays on the page. */
export const Alert = {
  Root,
  Title: /* @__PURE__ */ styled('p', 'font-semibold'),
  // Not a `p`: buttons in a box of their own belong here too, and HTML ends a paragraph at a `div`.
  Description: /* @__PURE__ */ styled('div', ''),
};
