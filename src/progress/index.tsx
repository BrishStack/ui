import { bx } from '@brishstack/css/merge';
import { createUniqueId, type Renderable, Show, splitProps } from '@brishstack/js';
import { Progress as Primitive, type ProgressRootProps } from '@brishstack/primitives/progress';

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
    <div class={bx('grid w-full min-w-0 grid-cols-1 gap-2 text-sm', own.class)}>
      <Show when={own.label}>
        <div class="flex justify-between gap-3">
          <span id={id} class="min-w-0 font-[550]">
            {own.label}
          </span>
          {/* The bar says the same to screen readers. */}
          <span aria-hidden="true" class="shrink-0 text-quiet tabular-nums">
            {words()}
          </span>
        </div>
      </Show>
      <Primitive.Root
        aria-labelledby={own.label ? id : undefined}
        {...rest}
        class="h-1.5 overflow-hidden rounded-full bg-soft inset-ring inset-ring-edge"
      >
        <Primitive.Indicator
          class="h-full rounded-full bg-primary transition-[width] duration-200 data-[state=indeterminate]:w-2/5 data-[state=indeterminate]:animate-[ui-progress_1.4s_ease-in-out_infinite_alternate] motion-reduce:transition-none motion-reduce:data-[state=indeterminate]:w-full! motion-reduce:data-[state=indeterminate]:animate-pulse!"
          style={share() === undefined ? undefined : { width: `${(share() as number) * 100}%` }}
        />
      </Primitive.Root>
    </div>
  );
}
