import { bx } from '@brishstack/css/merge';
import { createUniqueId, type Renderable, Show, splitProps } from '@brishstack/js';
import { Progress as Primitive, type ProgressRootProps } from '@brishstack/primitives/progress';
import * as look from '../../../components/progress/look.js';

export type ProgressProps = Omit<ProgressRootProps, 'children'> & {
  /** What is under way, above the bar with how far it is. Without it, set `aria-label`. */
  label?: Renderable;
};

/** How far something is. Without a `value` it only shows that work goes on. `class` is for the outside. */
export function Progress(props: ProgressProps): Renderable {
  const id = createUniqueId();
  const [own, rest] = splitProps(props, ['label', 'class']);
  const share = () => {
    const max = props.max !== undefined && props.max > 0 ? props.max : 100;
    return typeof props.value === 'number' ? Math.min(Math.max(props.value / max, 0), 1) : undefined;
  };
  const words = () => {
    const part = share();
    if (part === undefined) return '';
    const max = props.max ?? 100;
    return props.getValueLabel?.(part * max, max) ?? `${Math.round(part * 100)}%`;
  };
  return (
    <div class={bx(look.root, own.class)}>
      <Show when={own.label}>
        <div class={look.head}>
          <span id={id} class={look.label}>
            {own.label}
          </span>
          {/* The bar says the same to screen readers. */}
          <span aria-hidden="true" class={look.value}>
            {words()}
          </span>
        </div>
      </Show>
      <Primitive.Root aria-labelledby={own.label ? id : undefined} {...rest} class={look.bar}>
        <Primitive.Indicator
          class={look.indicator}
          style={share() === undefined ? undefined : { width: `${(share() as number) * 100}%` }}
        />
      </Primitive.Root>
    </div>
  );
}
