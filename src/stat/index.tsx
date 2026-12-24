import { bx } from '@brishstack/css/merge';
import { TrendingDownIcon, TrendingUpIcon } from '@brishstack/icons/jsx';
import { type Renderable, Show, splitProps } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';

export type StatProps = Omit<PartProps<'div'>, 'children'> & {
  label: Renderable;
  value: Renderable;
  /** How it moved, in words: `12% more than last week`. */
  change?: Renderable;
  /** The arrow before `change`. */
  trend?: 'up' | 'down' | undefined;
  /** Whether that is good. By default up is good and down is bad, which is wrong for refunds. */
  tone?: 'success' | 'danger' | 'neutral' | undefined;
};

const tones = { success: 'text-success-text', danger: 'text-danger-text', neutral: 'text-quiet' };

/** One number that matters. */
export function Stat(props: StatProps): Renderable {
  const [own, rest] = splitProps(props, ['label', 'value', 'change', 'trend', 'tone', 'class']);
  const tone = () => own.tone ?? (own.trend === 'up' ? 'success' : own.trend === 'down' ? 'danger' : 'neutral');
  return (
    <div {...rest} class={bx('grid min-w-0 grid-cols-1 gap-1 text-ink', own.class)}>
      <span class="text-[0.8125rem] text-quiet">{own.label}</span>
      <span class="font-heading text-3xl leading-tight font-semibold tracking-tight wrap-anywhere tabular-nums">
        {own.value}
      </span>
      <Show when={own.change}>
        <span data-part="change" class={bx('flex items-center gap-1.5 text-[0.8125rem]', tones[tone()])}>
          <Show when={own.trend === 'up'}>
            <TrendingUpIcon class="size-4 shrink-0" />
          </Show>
          <Show when={own.trend === 'down'}>
            <TrendingDownIcon class="size-4 shrink-0" />
          </Show>
          <span class="min-w-0">{own.change}</span>
        </span>
      </Show>
    </div>
  );
}
