import { bx } from '@brishstack/css/merge';
import { type Renderable, splitProps } from '@brishstack/js';
import { type DateFieldRootProps, DateField as Primitive } from '@brishstack/primitives/date-field';
import { mergeRefs } from '@brishstack/primitives/internal';
import { createGroupName } from '../internal/group-name.js';
import { parts, partsBox } from '../internal/segmented.js';

/** A date typed part by part, in the order of the reader's language. Quickest for a birthday. */
export function DateField(props: DateFieldRootProps): Renderable {
  const name = createGroupName();
  const [own, rest] = splitProps(props, ['class', 'ref']);
  return (
    <Primitive.Root
      {...rest}
      ref={mergeRefs<HTMLElement>(own.ref as never, name)}
      class={bx(partsBox, parts, 'gap-x-0 data-invalid:border-danger', own.class)}
    />
  );
}
export type { DateFieldRootProps as DateFieldProps };
