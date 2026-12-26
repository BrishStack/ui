import { bx } from '@brishstack/css/merge';
import { type Renderable, Show, splitProps } from '@brishstack/js';
import { Switch as Primitive, type SwitchRootProps } from '@brishstack/primitives/switch';
import { choice } from '../internal/control.js';

/**
 * On or off, and it works at once: for a choice that is sent with a form, use a Checkbox. Children
 * are its label, before the switch; without them, name it with `aria-label`. `class` is for the outside.
 */
export function Switch(props: SwitchRootProps): Renderable {
  const [own, rest] = splitProps(props, ['class', 'children']);
  const Track = (track: { class?: SwitchRootProps['class'] }) => (
    <Primitive.Root
      {...rest}
      class={bx(
        'group inline-flex h-6 w-10 shrink-0 cursor-pointer items-center rounded-[0.75rem] border border-transparent bg-edge p-0.5 outline-offset-2 transition-colors focus-visible:outline-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:rounded-ee-[min(0.75rem,calc(var(--radius-corner)_+_max(0px,var(--radius-corner)_-_var(--radius-control)_+_0.01px)*9999))] data-[state=checked]:bg-primary motion-reduce:transition-none',
        track.class,
      )}
    >
      <Primitive.Thumb class="size-4.5 rounded-[0.5625rem] bg-surface transition-transform group-data-[state=checked]:translate-x-4 group-data-[state=checked]:rounded-ee-[min(0.5625rem,calc(var(--radius-corner)_+_max(0px,var(--radius-corner)_-_var(--radius-control)_+_0.01px)*9999))] group-data-[state=checked]:bg-on-primary rtl:group-data-[state=checked]:-translate-x-4 motion-reduce:transition-none forced-colors:border" />
    </Primitive.Root>
  );
  return (
    <Show when={own.children !== undefined} fallback={<Track class={own.class} />}>
      {/* biome-ignore lint/a11y/noLabelWithoutControl: the switch is a button, which a label can name. */}
      <label class={bx(choice, 'relative flex justify-between *:disabled:opacity-100', own.class)}>
        <span class="min-w-0">{own.children}</span>
        <Track />
      </label>
    </Show>
  );
}
export type { SwitchRootProps as SwitchProps };
