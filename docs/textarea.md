# Textarea

A field for several lines of text, such as a note.

```tsx live
import { Textarea } from '@brishstack/ui/textarea';

export default () => (
  <Textarea
    aria-label="Note"
    placeholder="Anything the driver should know?"
    rows={4}
    class="max-w-sm"
  />
);
```

## Count the letters

```tsx live height=230
import { signal } from '@brishstack/js';
import { Text } from '@brishstack/ui/text';
import { Textarea } from '@brishstack/ui/textarea';

const most = 80;

export default () => {
  const [text, setText] = signal('');

  return (
    <div class="grid w-full max-w-sm gap-1.5">
      <Textarea
        aria-label="About you"
        aria-describedby="about-count"
        maxlength={most}
        value={text()}
        onInput={(event) => setText(event.currentTarget.value)}
      />
      <Text id="about-count" size="sm" tone="quiet" class="text-end">
        {text().length} of {most}
      </Text>
    </div>
  );
};
```

## Make it look different

```tsx live height=190
import { Textarea } from '@brishstack/ui/textarea';

export default () => (
  <Textarea
    aria-label="Letter"
    rows={3}
    class="max-w-sm resize-none rounded-none border-transparent bg-soft p-4 text-base"
  >
    Dear Ana,
  </Textarea>
);
```

## Good to know

- It grows with its text in browsers that can do that. `class="resize-none"` stops people from resizing it.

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

When classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](https://github.com/BrishStack/ui/blob/main/src/libraries/brishstack/textarea/index.tsx).

```sh
npx bsui add textarea
```
