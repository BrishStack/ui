# SplitButton

A button for the usual action, joined to an arrow that opens other ways to do it.

```tsx live
import { signal } from '@brishstack/js';
import { Badge } from '@brishstack/ui/badge';
import { SplitButton } from '@brishstack/ui/split-button';

export default () => {
  const [state, setState] = signal('Draft');

  return (
    <>
      <SplitButton.Root variant="primary">
        <SplitButton.Action onClick={() => setState('Published')}>
          Publish
        </SplitButton.Action>
        <SplitButton.Trigger label="More ways to publish" />
        <SplitButton.Content>
          <SplitButton.Item onSelect={() => setState('Scheduled')}>
            Schedule for later
          </SplitButton.Item>
          <SplitButton.Item onSelect={() => setState('Draft')}>
            Save as draft
          </SplitButton.Item>
        </SplitButton.Content>
      </SplitButton.Root>
      <Badge role="status">{state()}</Badge>
    </>
  );
};
```

## Remember what people chose

The main button does what was chosen last:

```tsx live
import { signal } from '@brishstack/js';
import { SplitButton } from '@brishstack/ui/split-button';

const ways = {
  merge: 'Merge',
  squash: 'Squash and merge',
  rebase: 'Rebase and merge',
};

export default () => {
  const [way, setWay] = signal<keyof typeof ways>('merge');

  return (
    <SplitButton.Root>
      <SplitButton.Action>{ways[way()]}</SplitButton.Action>
      <SplitButton.Trigger label="Choose how" />
      <SplitButton.Content>
        <SplitButton.Item onSelect={() => setWay('merge')}>
          {ways.merge}
        </SplitButton.Item>
        <SplitButton.Item onSelect={() => setWay('squash')}>
          {ways.squash}
        </SplitButton.Item>
        <SplitButton.Separator />
        <SplitButton.Item onSelect={() => setWay('rebase')}>
          {ways.rebase}
        </SplitButton.Item>
      </SplitButton.Content>
    </SplitButton.Root>
  );
};
```

## Make it look different

```tsx live
import { DownloadIcon } from '@brishstack/icons/jsx';
import { SplitButton } from '@brishstack/ui/split-button';

export default () => (
  <SplitButton.Root variant="soft" size="lg">
    <SplitButton.Action class="px-8">Download</SplitButton.Action>
    <SplitButton.Trigger label="Other files">
      <DownloadIcon />
    </SplitButton.Trigger>
    <SplitButton.Content class="rounded-none">
      <SplitButton.Item class="rounded-none">As a ZIP</SplitButton.Item>
    </SplitButton.Content>
  </SplitButton.Root>
);
```

## Good to know

- `variant` and `size` on `Root` are for both halves, as in [Button](button.md).
- `label` names the arrow, so say what is behind it.
- The menu holds variations of the main action. For unrelated actions, use a [DropdownMenu](dropdown-menu.md), whose other parts also work here.

<!-- Written by `npm run guides`. Change `scripts/words.mjs`, or the comments in the source. -->

## Parts

| Part | What it is |
| --- | --- |
| `SplitButton.Root` | Holds both buttons and the menu. |
| `SplitButton.Action` | The main button. |
| `SplitButton.Trigger` | The arrow that opens the menu. |
| `SplitButton.Content` | The menu. |
| `SplitButton.Item` | One of the rows. |
| `SplitButton.Separator` | A line between two groups. |

## Props

### SplitButton.Root

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `variant` | `'danger'`, `'ghost'`, `'outline'`, `'primary'`, `'soft'` | `'outline'` | The look of both buttons. |
| `size` | `'sm'`, `'md'`, `'lg'` | `'md'` | How large it is. |
| `open` | `boolean` |  | Whether it is open, when you hold that yourself. Use it with `onOpenChange`. |
| `defaultOpen` | `boolean` | `false` | Whether it is open at the start. |
| `onOpenChange` | `(open: boolean) => void` |  | Runs with `true` when it opens and `false` when it closes. |
| `placement` | `top`, `right`, `bottom`, `left`, each also with `-start` or `-end` | `'bottom-end'` | Where the menu opens. |
| `offset` | `number` | `6` | The space between the two, in pixels. |

### SplitButton.Action

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `variant` | `'danger'`, `'ghost'`, `'outline'`, `'primary'`, `'soft'` |  | Another look for this one button. |
| `size` | `'sm'`, `'md'`, `'lg'` |  | Another size for this one button. |
| `loading` | `boolean` |  | Work is under way: a spinner takes the place of the text. Ignores presses, and stays focusable. |

### SplitButton.Trigger

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `label` | `string` | needed | The name of the arrow button, for screen readers. |

### SplitButton.Item

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `disabled` | `boolean` | `false` | It is shown, and cannot be chosen. |
| `onSelect` | `(event: Event) => void` |  | Chosen, by click or keyboard. `event.preventDefault()` keeps the menu open. |
| `variant` | `'danger'` |  | `danger` for what destroys something. |

Every part also takes `class`, and what the element it draws takes, such as `id` and `onClick`.

## Keys

| Key | Does |
| --- | --- |
| Enter, Space, Down on the trigger | opens on the first item (Up: on the last) |
| Up, Down | moves, wrapping |
| Home, End, PageUp, PageDown | first or last item |
| Enter, Space | chooses |
| Right | opens a submenu |
| Left | closes a submenu |
| a letter | jumps to an item that starts with it |
| Escape, Tab | closes |

Left and Right swap in right-to-left.

## Change its look

### Your own copy

When classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](https://github.com/BrishStack/ui/blob/main/src/libraries/brishstack/split-button/index.tsx).

```sh
npx bsui add split-button
```
