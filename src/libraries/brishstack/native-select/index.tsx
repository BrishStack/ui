import { bx } from '@brishstack/css/merge';
import { ChevronDownIcon } from '@brishstack/icons/jsx';
import { type Renderable, splitProps } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import * as look from '../../../components/native-select/look.js';

/** The browser's own select, with the phone's own picker. Give it `<option>`s. `class` is for the outside. */
export function NativeSelect(props: PartProps<'select'>): Renderable {
  const [own, rest] = splitProps(props, ['class']);
  return (
    <span class={bx(look.root, own.class)}>
      <select {...rest} class={look.select} />
      <ChevronDownIcon class={look.icon} />
    </span>
  );
}
