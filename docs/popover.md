# Popover

A small panel beside the button that opens it, for a few words or controls.

```tsx live
import { Button } from '@brishstack/ui/button';
import { Input } from '@brishstack/ui/input';
import { Popover } from '@brishstack/ui/popover';

export default () => (
  <Popover.Root>
    <Popover.Trigger as={Button}>Share</Popover.Trigger>
    <Popover.Content>
      <b>Share this list</b>
      <Input aria-label="Link" readonly value="brish.link/tea" />
      <Popover.Close as={Button} size="sm">
        Done
      </Popover.Close>
    </Popover.Content>
  </Popover.Root>
);
```

## Where it opens

`placement` is the side and `offset` the space. When there is no room, it goes to the other side:

```tsx live
import { For } from '@brishstack/js';
import { Button } from '@brishstack/ui/button';
import { Popover } from '@brishstack/ui/popover';

const sides = ['top', 'right', 'bottom', 'left'] as const;

export default () => (
  <For each={sides}>
    {(side) => (
      <Popover.Root placement={side}>
        <Popover.Trigger as={Button} size="sm">
          {side}
        </Popover.Trigger>
        <Popover.Content class="w-auto">It opens at the {side}.</Popover.Content>
      </Popover.Root>
    )}
  </For>
);
```

## Close it yourself

```tsx live
import { EditIcon } from '@brishstack/icons/jsx';
import { signal } from '@brishstack/js';
import { Button } from '@brishstack/ui/button';
import { FormField } from '@brishstack/ui/form-field';
import { Popover } from '@brishstack/ui/popover';

export default () => {
  const [open, setOpen] = signal(false);
  const [name, setName] = signal('Untitled');

  return (
    <Popover.Root open={open()} onOpenChange={setOpen}>
      <Popover.Trigger as={Button}>
        {name()} <EditIcon />
      </Popover.Trigger>
      <Popover.Content>
        <form
          class="grid gap-3"
          onSubmit={(event) => {
            event.preventDefault();
            setName(String(new FormData(event.currentTarget).get('name')));
            setOpen(false);
          }}
        >
          <FormField label="Name" name="name" value={name()} required />
          <Button type="submit" size="sm" variant="primary">
            Rename
          </Button>
        </form>
      </Popover.Content>
    </Popover.Root>
  );
};
```

## Make it look different

```tsx live
import { Button } from '@brishstack/ui/button';
import { Popover } from '@brishstack/ui/popover';

export default () => (
  <Popover.Root placement="bottom">
    <Popover.Trigger as={Button}>What is this?</Popover.Trigger>
    <Popover.Content class="w-56 rounded-none border-0 bg-ink text-sm text-canvas">
      The number of people who opened your letter.
    </Popover.Content>
  </Popover.Root>
);
```

## Good to know

- The panel is named by its button. Give `Content` an `aria-label` for another name.
- `Popover.Anchor` around something else places the panel there.
- `Popover.Close` is a button inside that closes it.
- For a list of actions, use a [DropdownMenu](dropdown-menu.md).

<!-- Written by `npm run guides`. Change `scripts/words.mjs`, or the comments in the source. -->

## Parts

| Part | What it is |
| --- | --- |
| `Popover.Root` | Holds all the others, and the state. |
| `Popover.Trigger` | The button that opens it. |
| `Popover.Anchor` | Something else to open beside, in place of the trigger. |
| `Popover.Content` | What opens. |
| `Popover.Close` | A button that closes it. |

## Props

### Popover.Root

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `defaultOpen` | `boolean` | `false` | Whether it is open at the start. |
| `onOpenChange` | `(open: boolean) => void` |  | Runs with `true` when it opens and `false` when it closes. |
| `modal` | `boolean` | `false` | The rest of the page waits, as for a dialog. |
| `closeOnEscape` | `boolean` | `true` | The Escape key closes it. |
| `closeOnOutsidePress` | `boolean` | `true` | A press beside it closes it. |
| `labels` | `{ close }` |  | Text the dialog adds itself. |
| `onOpenAutoFocus` | `(event: Event) => void` |  | Before focus moves in. `event.preventDefault()` leaves focus where it is. |
| `onCloseAutoFocus` | `(event: Event) => void` |  | Before focus returns to the trigger. `event.preventDefault()` leaves focus where it is. |
| `onEscapeKeyDown` | `(event: KeyboardEvent) => void` |  | Escape was pressed. `event.preventDefault()` keeps the dialog open. |
| `onPointerDownOutside` | `(event: FocusEvent \| PointerEvent) => void` |  | A press landed outside. `event.preventDefault()` keeps the dialog open. |
| `requireTitle` | `boolean` | `false` | A message in the console while you build, when there is no title. |
| `open` | `boolean` |  | The open state, when you own it. |
| `placement` | `top`, `right`, `bottom`, `left`, each also with `-start` or `-end` | `'bottom-start'` | Which side it opens on. It goes to the other side when there is no room. |
| `offset` | `number` | `6` | The space between the two, in pixels. |
| `flip` | `boolean` | `true` | Switch sides when there is no room. |
| `shift` | `number \| false` | `0` | Stay inside the viewport by this much. `false` is off. |
| `dir` | `'ltr'`, `'rtl'` | as around it | The direction of the text. |
| `arrowSize` | `number` | `10` | The arrow's size, for its place along the edge. |

Every part also takes `class`, and what the element it draws takes, such as `id` and `onClick`.

## Keys

| Key | What it does |
| --- | --- |
| Enter, Space | On the trigger: opens or closes it. |
| Tab, Shift+Tab | Moves through the content, and out of it, which closes a non-modal popover. |
| Escape | Closes the top layer only: a popover inside a dialog closes first. |

## Change its look

### Values to change

Its look comes from these. Set one in [your theme](theming.md#change-a-value) for all components, or on this one with a class such as `[--radius-control:0px]`.

| Value | What it is here |
| --- | --- |
| `--color-ink` | text |
| `--color-line` | thin lines |
| `--color-surface` | its background |
| `--radius-control` | its round corners |
| `--radius-corner` | its one corner with a point |
| `--radius-panel` | the corners of a panel |

### States

Put one of these before a class, and the class counts only then.

| Before a class | Counts while |
| --- | --- |
| `data-[state=closed]:` | it closes |
| `data-[state=open]:` | it is open |

### Your own copy

When classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](https://github.com/BrishStack/ui/blob/main/src/libraries/brishstack/popover/index.tsx).

```sh
npx bsui add popover
```
