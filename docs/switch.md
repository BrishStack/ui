# Switch

Turns something on or off at once, such as a setting.

```tsx live
import { signal } from '@brishstack/js';
import { Switch } from '@brishstack/ui/switch';

export default () => {
  const [news, setNews] = signal(true);

  return (
    <div class="grid w-full max-w-xs gap-4">
      <Switch checked={news()} onCheckedChange={setNews}>
        Order updates
      </Switch>
      <Switch disabled={!news()}>Also by text message</Switch>
    </div>
  );
};
```

## In a form

With a `name`, it is sent as `on`, or as its `value`. When it is off, nothing is sent:

```tsx live height=230
import { signal } from '@brishstack/js';
import { Button } from '@brishstack/ui/button';
import { Switch } from '@brishstack/ui/switch';
import { Text } from '@brishstack/ui/text';

export default () => {
  const [sent, setSent] = signal('');

  return (
    <form
      class="grid w-full max-w-xs gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        setSent(
          new FormData(event.currentTarget).has('public')
            ? 'Everyone sees it.'
            : 'Only you see it.',
        );
      }}
    >
      <Switch name="public" defaultChecked>
        Show my profile
      </Switch>
      <div class="flex items-center gap-3">
        <Button type="submit" size="sm">
          Save
        </Button>
        <Text role="status" size="sm" tone="quiet">
          {sent()}
        </Text>
      </div>
    </form>
  );
};
```

## Without words

```tsx live
import { Switch } from '@brishstack/ui/switch';

export default () => <Switch aria-label="Wi-Fi" defaultChecked />;
```

## Make it look different

```tsx live height=190
import { Switch } from '@brishstack/ui/switch';

export default () => (
  <div class="grid w-full max-w-xs gap-4">
    <Switch
      defaultChecked
      class="[--color-on-primary:white] [--color-primary:#0f766e]"
    >
      Another colour
    </Switch>
    <Switch class="rounded-control border border-line p-3">In a box</Switch>
  </div>
);
```

## Good to know

- A switch works at once. For a choice that is sent with a form, use a [Checkbox](checkbox.md).
- The children are its label, before the switch. Without them, name it with `aria-label`.

<!-- Written by `npm run guides`. Change `scripts/words.mjs`, or the comments in the source. -->

## Props

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `name` | `string` |  | Its name in a form. Give one, and it is sent. |
| `value` | `string` | `'on'` | What a form sends when it is on. |
| `disabled` | `boolean` | `false` | Cannot be used, and is not sent with a form. |
| `defaultChecked` | `boolean` | `false` | Whether it is on at the start. |
| `onCheckedChange` | `(checked: boolean) => void` |  | Runs with the new state. |
| `required` | `boolean` | `false` | The form is not sent while it is empty. |
| `checked` | `boolean` |  | Whether it is on, when you hold that yourself. Use it with `onCheckedChange`. |

It also takes `class`, and what the element it draws takes, such as `id` and `onClick`.

## Keys

| Key | Does |
| --- | --- |
| Enter, Space | turns it on or off |

## Change its look

### Values to change

Its look comes from these. Set one in [your theme](theming.md#change-a-value) for all components, or on this one with a class such as `[--radius-control:0px]`.

| Value | What it is here |
| --- | --- |
| `--color-edge` | the border of a control |
| `--color-on-primary` | text on the main colour |
| `--color-primary` | the main colour |
| `--color-ring` | the ring of the focus |
| `--color-surface` | its background |
| `--radius-control` | its round corners |
| `--radius-corner` | its one corner with a point |

### States

Put one of these before a class, and the class counts only then.

| Before a class | Counts while |
| --- | --- |
| `data-[state=checked]:` | it is chosen |

### Your own copy

When classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](https://github.com/BrishStack/ui/blob/main/src/libraries/brishstack/switch/index.tsx).

```sh
npx bsui add switch
```
