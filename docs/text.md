# Text

A paragraph in the sizes and colours of the theme.

```tsx live
import { Text } from '@brishstack/ui/text';

export default () => (
  <div class="grid gap-2">
    <Text size="lg">A strong black tea from the banks of the Brahmaputra.</Text>
    <Text>Four minutes in water that has just boiled.</Text>
    <Text tone="quiet" size="sm">
      Prices include VAT.
    </Text>
  </div>
);
```

## Every colour

```tsx live height=270
import { For } from '@brishstack/js';
import { Text } from '@brishstack/ui/text';

const tones = [
  'ink',
  'quiet',
  'primary',
  'success',
  'warning',
  'danger',
  'info',
] as const;

export default () => (
  <div class="grid gap-1">
    <For each={tones}>{(tone) => <Text tone={tone}>This is {tone}.</Text>}</For>
  </div>
);
```

## Another element

```tsx live
import { Text } from '@brishstack/ui/text';

export default () => (
  <Text>
    It costs{' '}
    <Text as="strong" tone="success">
      nothing
    </Text>{' '}
    until March.
  </Text>
);
```

## Make it look different

```tsx live height=190
import { Text } from '@brishstack/ui/text';

export default () => (
  <div class="grid gap-3">
    <Text class="border-s-4 border-line ps-4 italic">
      A quote, with a line beside it.
    </Text>
    <Text class="max-w-xs truncate text-nowrap">
      One line only, and dots where there is no more room for words.
    </Text>
  </div>
);
```

## Good to know

- A paragraph. Use `as="span"` for words inside one.
- Lines stay short enough to read. `class="max-w-none"` lets them run on.

<!-- Written by `npm run guides`. Change `scripts/words.mjs`, or the comments in the source. -->

## Props

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `size` | `'sm'`, `'md'`, `'lg'` | `'md'` | How large it is. |
| `tone` | `'danger'`, `'info'`, `'ink'`, `'primary'`, `'quiet'`, `'success'`, `'warning'` | `'ink'` | Its colour, by what it says. |

It also takes `class`, and what the element it draws takes, such as `id` and `onClick`.

## Change its look

### Values to change

Its look comes from these. Set one in [your theme](theming.md#change-a-value) for all components, or on this one with a class such as `[--color-danger-text:teal]`.

| Value | What it is here |
| --- | --- |
| `--color-danger-text` | red text |
| `--color-info-text` | blue text |
| `--color-ink` | text |
| `--color-primary-text` | text in the main colour |
| `--color-quiet` | quiet text |
| `--color-success-text` | green text |
| `--color-warning-text` | orange text |

### Your own copy

When classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](https://github.com/BrishStack/ui/blob/main/src/libraries/brishstack/text/index.tsx).

```sh
npx bsui add text
```
