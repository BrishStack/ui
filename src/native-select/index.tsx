import { bx } from '@brishstack/css/merge';
import { ChevronDownIcon } from '@brishstack/icons/jsx';
import { type Renderable, splitProps } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { box, off } from '../internal/control.js';

/** The browser's own select, with the phone's own picker. Give it `<option>`s. `class` is for the outside. */
export function NativeSelect(props: PartProps<'select'>): Renderable {
  const [own, rest] = splitProps(props, ['class']);
  return (
    <span class={bx('relative block w-full min-w-0', own.class)}>
      <select {...rest} class={`${box} ${off} appearance-none ps-3 pe-9 text-base sm:text-sm`} />
      <ChevronDownIcon class="pointer-events-none absolute end-3 top-1/2 size-4.5 -translate-y-1/2 text-quiet" />
    </span>
  );
}
