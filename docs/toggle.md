# Toggle

A button that stays pressed until it is pressed again, for a tool such as bold.

```tsx live
import { BoldIcon, PinIcon } from '@brishstack/icons/jsx';
import { Toggle } from '@brishstack/ui/toggle';

export default () => (
  <>
    <Toggle aria-label="Bold" defaultPressed>
      <BoldIcon />
    </Toggle>
    <Toggle>
      <PinIcon /> Keep on top
    </Toggle>
  </>
);
```

## Hold it yourself

```tsx live
import { VolumeIcon, VolumeOffIcon } from '@brishstack/icons/jsx';
import { Show, signal } from '@brishstack/js';
import { Text } from '@brishstack/ui/text';
import { Toggle } from '@brishstack/ui/toggle';

export default () => {
  const [muted, setMuted] = signal(false);

  return (
    <>
      <Toggle aria-label="Mute" pressed={muted()} onPressedChange={setMuted}>
        <Show when={muted()} fallback={<VolumeIcon />}>
          <VolumeOffIcon />
        </Show>
      </Toggle>
      <Text role="status" size="sm" tone="quiet">
        {muted() ? 'Quiet' : 'You hear everything'}
      </Text>
    </>
  );
};
```

## Sizes

```tsx live
import { Toggle } from '@brishstack/ui/toggle';

export default () => (
  <>
    <Toggle size="sm">Small</Toggle>
    <Toggle>Medium</Toggle>
    <Toggle size="lg">Large</Toggle>
  </>
);
```

## Make it look different

`data-[state=on]:` counts while it is pressed:

```tsx live
import { Toggle } from '@brishstack/ui/toggle';

export default () => (
  <Toggle
    defaultPressed
    class="rounded-full px-5 data-[state=on]:bg-success-soft data-[state=on]:text-success-text"
  >
    Follow
  </Toggle>
);
```

## Good to know

- Keep its name the same when it is pressed: screen readers say that it is.
- `size` is `sm`, `md` or `lg`.
- To hold its state yourself, give `pressed` and `onPressedChange`.
- For a setting, use a [Switch](switch.md).

<!-- Written by `npm run guides`. Change `scripts/words.mjs`, or the comments in the source. -->

## Props

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `disabled` | `boolean` | `false` | Cannot be used, and is not sent with a form. |
| `defaultPressed` | `boolean` | `false` | Whether it is pressed at the start. |
| `onPressedChange` | `(pressed: boolean) => void` |  | Runs with `true` when it is pressed in. |
| `pressed` | `boolean` |  | Whether it is pressed in, when you hold that yourself. Use it with `onPressedChange`. |
| `size` | `'sm'`, `'md'`, `'lg'` | `'md'` | How large it is. |

It also takes `class`, and what the element it draws takes, such as `id` and `onClick`.

## Keys

| Key | Does |
| --- | --- |
| Enter, Space | presses or releases |

## Change its look

### Values to change

Its look comes from these. Set one in [your theme](theming.md#change-a-value) for all components, or on this one with a class such as `[--color-primary:teal]`.

| Value | What it is here |
| --- | --- |
| `--color-primary` | the main colour |
| `--color-primary-text` | text in the main colour |
| `--color-soft` | quiet backgrounds, and what is under the pointer |

### States

Put one of these before a class, and the class counts only then.

| Before a class | Counts while |
| --- | --- |
| `data-[state=on]:` | it is pressed in |

### Your own copy

When classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](https://github.com/BrishStack/ui/blob/main/src/libraries/brishstack/toggle/index.tsx).

```sh
npx bsui add toggle
```
