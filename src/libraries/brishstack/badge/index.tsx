import type { VariantProps } from '@brishstack/css/merge';
import { type Renderable, splitProps } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { Polymorphic } from '@brishstack/primitives/internal';
import * as look from '../../../components/badge/look.js';

export type BadgeProps = PartProps<'span'> & Omit<VariantProps<typeof look.choices>, 'class' | 'className'>;

/** A short state or count. It is round, because it cannot be pressed. */
export function Badge(props: BadgeProps): Renderable {
  const [own, rest] = splitProps(props, ['variant', 'class']);
  return <Polymorphic tag="span" {...rest} class={look.badgeClass({ variant: own.variant, class: own.class })} />;
}
