# Tabs

Several panels in one place, of which one shows at a time.

```tsx live
import { Tabs } from '@brishstack/ui/tabs';

export default () => (
  <Tabs.Root defaultValue="details">
    <Tabs.List aria-label="Assam">
      <Tabs.Trigger value="details">Details</Tabs.Trigger>
      <Tabs.Trigger value="brewing">Brewing</Tabs.Trigger>
      <Tabs.Trigger value="reviews">Reviews</Tabs.Trigger>
    </Tabs.List>
    <Tabs.Content value="details">
      Picked in June, on the south bank of the river.
    </Tabs.Content>
    <Tabs.Content value="brewing">
      Four minutes in water that has just boiled.
    </Tabs.Content>
    <Tabs.Content value="reviews">No reviews yet.</Tabs.Content>
  </Tabs.Root>
);
```

## Hold the open tab yourself

```tsx live height=210
import { signal } from '@brishstack/js';
import { Button } from '@brishstack/ui/button';
import { Tabs } from '@brishstack/ui/tabs';

export default () => {
  const [tab, setTab] = signal('write');

  return (
    <Tabs.Root value={tab()} onValueChange={setTab}>
      <Tabs.List aria-label="Comment">
        <Tabs.Trigger value="write">Write</Tabs.Trigger>
        <Tabs.Trigger value="look">Preview</Tabs.Trigger>
      </Tabs.List>
      <Tabs.Content value="write">
        <Button size="sm" onClick={() => setTab('look')}>
          See how it looks
        </Button>
      </Tabs.Content>
      <Tabs.Content value="look">A fine comment.</Tabs.Content>
    </Tabs.Root>
  );
};
```

## Beside the panel

```tsx live height=210
import { LockIcon, UserIcon } from '@brishstack/icons/jsx';
import { Tabs } from '@brishstack/ui/tabs';

export default () => (
  <Tabs.Root orientation="vertical" defaultValue="you">
    <Tabs.List aria-label="Settings">
      <Tabs.Trigger value="you">
        <UserIcon /> You
      </Tabs.Trigger>
      <Tabs.Trigger value="safe">
        <LockIcon /> Safety
      </Tabs.Trigger>
    </Tabs.List>
    <Tabs.Content value="you">Your name and picture.</Tabs.Content>
    <Tabs.Content value="safe">Your password and devices.</Tabs.Content>
  </Tabs.Root>
);
```

## Make it look different

```tsx live height=180
import { Tabs } from '@brishstack/ui/tabs';

const look =
  'rounded-full border-0 px-4 data-[state=active]:rounded-full data-[state=active]:bg-primary data-[state=active]:text-on-primary';

export default () => (
  <Tabs.Root defaultValue="in">
    <Tabs.List aria-label="Mail" class="gap-2 border-0">
      <Tabs.Trigger value="in" class={look}>
        Inbox
      </Tabs.Trigger>
      <Tabs.Trigger value="out" class={look}>
        Sent
      </Tabs.Trigger>
    </Tabs.List>
    <Tabs.Content value="in">4 letters</Tabs.Content>
    <Tabs.Content value="out">None yet</Tabs.Content>
  </Tabs.Root>
);
```

## Good to know

- Tabs change what is shown in one place. To go to another page, use links: a [NavigationMenu](navigation-menu.md) or a [Sidebar](sidebar.md).
- `orientation="vertical"` puts the tabs beside the panel.
- When there are more tabs than fit, the row scrolls sideways.

<!-- Written by `npm run guides`. Change `scripts/words.mjs`, or the comments in the source. -->

## Parts

| Part | What it is |
| --- | --- |
| `Tabs.Root` | Holds all the others, and the state. |
| `Tabs.List` | The row of tabs. |
| `Tabs.Trigger` | One tab. |
| `Tabs.Content` | The panel of a tab. |

## Props

### Tabs.Root

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `defaultValue` | `string` |  | The value at the start. It looks after itself from there. |
| `onValueChange` | `(value: string) => void` |  | Runs with the new value. |
| `orientation` | `'horizontal'`, `'vertical'` | `'horizontal'` | The direction it lies in. |
| `activationMode` | `'automatic'`, `'manual'` |  | `'automatic'` (default) selects a tab as focus reaches it; `'manual'` needs Enter or Space. |
| `value` | `string` |  | The open tab, when you hold it yourself. Use it with `onValueChange`. |

### Tabs.Trigger

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `value` | `string` | needed | The name of its panel: the `value` of a `Tabs.Content`. |

### Tabs.Content

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `value` | `string` | needed | Its name: the `value` of a `Tabs.Trigger`. |

Every part also takes `class`, and what the element it draws takes, such as `id` and `onClick`.

## Keys

| Key | Does |
| --- | --- |
| arrows along the list | moves between tabs |
| Home, End | first or last |
| Enter, Space | selects, with `activationMode="manual"` |
| Tab | into the panel |

Left and Right swap in right-to-left.

## Change its look

### Values to change

Its look comes from these. Set one in [your theme](theming.md#change-a-value) for all components, or on this one with a class such as `[--radius-control:0px]`.

| Value | What it is here |
| --- | --- |
| `--color-ink` | text |
| `--color-line` | thin lines |
| `--color-primary` | the main colour |
| `--color-primary-text` | text in the main colour |
| `--color-quiet` | quiet text |
| `--color-ring` | the ring of the focus |
| `--color-soft` | quiet backgrounds, and what is under the pointer |
| `--radius-control` | its round corners |
| `--radius-corner` | its one corner with a point |

### States

Put one of these before a class, and the class counts only then.

| Before a class | Counts while |
| --- | --- |
| `data-[orientation=vertical]:` | it stands |
| `data-[state=active]:` | its tab is open |

### Your own copy

When classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](https://github.com/BrishStack/ui/blob/main/src/libraries/brishstack/tabs/index.tsx).

```sh
npx bsui add tabs
```
