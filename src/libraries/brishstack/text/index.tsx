import type { VariantProps } from '@brishstack/css/merge';
import { type Renderable, splitProps } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { Polymorphic } from '@brishstack/primitives/internal';
import * as look from '../../../components/text/look.js';

export type TextProps = PartProps<'p'> & Omit<VariantProps<typeof look.choices>, 'class' | 'className'>;

/** A paragraph. `as="span"` for words inside one. */
export function Text(props: TextProps): Renderable {
  const [own, rest] = splitProps(props, ['size', 'tone', 'class']);
  return <Polymorphic tag="p" {...rest} class={look.textClass({ size: own.size, tone: own.tone, class: own.class })} />;
}
