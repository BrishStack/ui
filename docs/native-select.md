# NativeSelect

The browser's own list to choose one option from, in the look of the other fields.

```tsx live
import { NativeSelect } from '@brishstack/ui/native-select';

export default () => (
  <NativeSelect aria-label="Country" name="country" class="max-w-xs">
    <option value="bd">Bangladesh</option>
    <option value="jp">Japan</option>
    <option value="pt">Portugal</option>
  </NativeSelect>
);
```

## With groups and an empty first choice

```tsx live height=170
import { FormField } from '@brishstack/ui/form-field';
import { NativeSelect } from '@brishstack/ui/native-select';

export default () => (
  <FormField as={NativeSelect} label="Size" name="size" required class="max-w-xs">
    <option value="">Choose one</option>
    <optgroup label="Children">
      <option value="128">128</option>
      <option value="140">140</option>
    </optgroup>
    <optgroup label="Adults">
      <option value="m">M</option>
      <option value="l">L</option>
    </optgroup>
  </FormField>
);
```

## Hold the choice yourself

```tsx live height=160
import { signal } from '@brishstack/js';
import { NativeSelect } from '@brishstack/ui/native-select';
import { Text } from '@brishstack/ui/text';

export default () => {
  const [zone, setZone] = signal('utc');

  return (
    <div class="flex flex-wrap items-center gap-4">
      <NativeSelect
        aria-label="Time zone"
        class="w-48"
        value={zone()}
        onChange={(event) => setZone(event.currentTarget.value)}
      >
        <option value="utc">UTC</option>
        <option value="cet">Berlin</option>
        <option value="jst">Tokyo</option>
      </NativeSelect>
      <Text role="status" size="sm" tone="quiet">
        {zone()}
      </Text>
    </div>
  );
};
```

## Make it look different

```tsx live
import { NativeSelect } from '@brishstack/ui/native-select';

export default () => (
  <NativeSelect
    aria-label="Year"
    class="max-w-40 [--color-edge:transparent] [--color-surface:var(--color-soft)] [--radius-control:0px]"
  >
    <option>2026</option>
    <option>2027</option>
  </NativeSelect>
);
```

## Good to know

- It opens the phone's own picker, which makes it the best choice for long, plain lists. For a list in your own style, use [Select](select.md).
- `class` is for the outside; everything else goes to the `<select>`.

<!-- Written by `npm run guides`. Change `scripts/words.mjs`, or the comments in the source. -->

## Props

It also takes `class`, and what the element it draws takes, such as `id` and `onClick`.

## Change its look

### Values to change

Its look comes from these. Set one in [your theme](theming.md#change-a-value) for all components, or on this one with a class such as `[--radius-control:0px]`.

| Value | What it is here |
| --- | --- |
| `--color-danger` | red, for errors |
| `--color-edge` | the border of a control |
| `--color-ink` | text |
| `--color-quiet` | quiet text |
| `--color-ring` | the ring of the focus |
| `--color-surface` | its background |
| `--radius-control` | its round corners |
| `--radius-corner` | its one corner with a point |
| `--ui-control` | the height of a control |

### States

Put one of these before a class, and the class counts only then.

| Before a class | Counts while |
| --- | --- |
| `aria-invalid:` | the value is wrong |

### Your own copy

When classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](https://github.com/BrishStack/ui/blob/main/src/libraries/brishstack/native-select/index.tsx).

```sh
npx bsui add native-select
```
