import { bx } from '@brishstack/css/merge';
import { type Renderable, splitProps } from '@brishstack/js';
import { mergeRefs } from '@brishstack/primitives/internal';
import { TimeField as Primitive, type TimeFieldRootProps } from '@brishstack/primitives/time-field';
import { createGroupName } from '../internal/group-name.js';
import * as look from '../../../components/time-field/look.js';

/** A time typed part by part, with 12 or 24 hours as the reader's language has it. */
export function TimeField(props: TimeFieldRootProps): Renderable {
  const name = createGroupName();
  const [own, rest] = splitProps(props, ['class', 'ref']);
  return (
    <Primitive.Root {...rest} ref={mergeRefs<HTMLElement>(own.ref as never, name)} class={bx(look.root, own.class)} />
  );
}
export type { TimeFieldRootProps as TimeFieldProps };
export type { TimeValue } from '@brishstack/primitives/time-field';
