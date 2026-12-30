import type { VariantProps } from '@brishstack/css/merge';
import { AlertCircleIcon, AlertTriangleIcon, CheckCircleIcon, InfoIcon } from '@brishstack/icons/jsx';
import { type Renderable, splitProps } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { styled } from '../internal/styled.js';
import * as look from '../../../components/alert/look.js';
const icons = {
  info: () => <InfoIcon />,
  success: () => <CheckCircleIcon />,
  warning: () => <AlertTriangleIcon />,
  danger: () => <AlertCircleIcon />,
};

export type AlertRootProps = PartProps<'div'> &
  Omit<VariantProps<typeof look.choices>, 'class' | 'className'> & {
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
      class={look.alertClass({ variant: own.variant, class: own.class })}
    >
      {own.icon === undefined ? icons[own.variant ?? 'info']() : own.icon}
      <div class={look.words}>{own.children}</div>
    </div>
  );
}

/** A message that stays on the page. */
export const Alert = {
  Root,
  Title: /* @__PURE__ */ styled('p', look.title),
  // Not a `p`: buttons in a box of their own belong here too, and HTML ends a paragraph at a `div`.
  Description: /* @__PURE__ */ styled('div', ''),
};
