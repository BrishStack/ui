import { bx } from '@brishstack/css/merge';
import { TrendingDownIcon, TrendingUpIcon } from '@brishstack/icons/jsx';
import { type Renderable, Show, splitProps } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import * as look from '../../../components/stat/look.js';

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

/** One number that matters. */
export function Stat(props: StatProps): Renderable {
  const [own, rest] = splitProps(props, ['label', 'value', 'change', 'trend', 'tone', 'class']);
  const tone = () => own.tone ?? (own.trend === 'up' ? 'success' : own.trend === 'down' ? 'danger' : 'neutral');
  return (
    <div {...rest} class={bx(look.root, own.class)}>
      <span class={look.label}>{own.label}</span>
      <span class={look.value}>{own.value}</span>
      <Show when={own.change}>
        <span data-part="change" class={bx(look.change, look.tones[tone()])}>
          <Show when={own.trend === 'up'}>
            <TrendingUpIcon class={look.up} />
          </Show>
          <Show when={own.trend === 'down'}>
            <TrendingDownIcon class={look.down} />
          </Show>
          <span class={look.changeText}>{own.change}</span>
        </span>
      </Show>
    </div>
  );
}
