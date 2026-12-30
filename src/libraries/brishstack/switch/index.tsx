import { bx } from '@brishstack/css/merge';
import { type Renderable, Show, splitProps } from '@brishstack/js';
import { Switch as Primitive, type SwitchRootProps } from '@brishstack/primitives/switch';
import * as look from '../../../components/switch/look.js';

/**
 * On or off, and it works at once: for a choice that is sent with a form, use a Checkbox. Children
 * are its label, before the switch; without them, name it with `aria-label`. `class` is for the outside.
 */
export function Switch(props: SwitchRootProps): Renderable {
  const [own, rest] = splitProps(props, ['class', 'children']);
  const Track = (track: { class?: SwitchRootProps['class'] }) => (
    <Primitive.Root {...rest} class={bx(look.root, track.class)}>
      <Primitive.Thumb class={look.thumb} />
    </Primitive.Root>
  );
  return (
    <Show when={own.children !== undefined} fallback={<Track class={own.class} />}>
      {/* biome-ignore lint/a11y/noLabelWithoutControl: the switch is a button, which a label can name. */}
      <label class={bx(look.withText, own.class)}>
        <span class={look.text}>{own.children}</span>
        <Track />
      </label>
    </Show>
  );
}
export type { SwitchRootProps as SwitchProps };
