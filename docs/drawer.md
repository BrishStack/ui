# Drawer

A panel that comes up from the bottom of a phone, and is pulled down to close.

```tsx live
import { Button } from '@brishstack/ui/button';
import { DescriptionList } from '@brishstack/ui/description-list';
import { Drawer } from '@brishstack/ui/drawer';

export default () => (
  <Drawer.Root>
    <Drawer.Trigger as={Button}>Basket</Drawer.Trigger>
    <Drawer.Content>
      <Drawer.Title>Your basket</Drawer.Title>
      <DescriptionList.Root>
        <DescriptionList.Term>Assam, 100 g</DescriptionList.Term>
        <DescriptionList.Details>৳420</DescriptionList.Details>
        <DescriptionList.Term>Delivery</DescriptionList.Term>
        <DescriptionList.Details>৳60</DescriptionList.Details>
      </DescriptionList.Root>
      <Drawer.Close as={Button} variant="primary">
        Check out
      </Drawer.Close>
    </Drawer.Content>
  </Drawer.Root>
);
```

## Hold it yourself

Close it when something in it was chosen:

```tsx live
import { signal } from '@brishstack/js';
import { Button } from '@brishstack/ui/button';
import { Drawer } from '@brishstack/ui/drawer';
import { RadioGroup } from '@brishstack/ui/radio-group';

export default () => {
  const [open, setOpen] = signal(false);
  const [sort, setSort] = signal('Newest');

  return (
    <Drawer.Root open={open()} onOpenChange={setOpen}>
      <Drawer.Trigger as={Button}>Sort: {sort()}</Drawer.Trigger>
      <Drawer.Content>
        <Drawer.Title>Sort by</Drawer.Title>
        <RadioGroup.Root
          aria-label="Sort by"
          value={sort()}
          onValueChange={(next) => {
            setSort(next);
            setOpen(false);
          }}
        >
          <RadioGroup.Item value="Newest">Newest</RadioGroup.Item>
          <RadioGroup.Item value="Cheapest">Cheapest</RadioGroup.Item>
        </RadioGroup.Root>
      </Drawer.Content>
    </Drawer.Root>
  );
};
```

## Make it look different

```tsx live
import { Button } from '@brishstack/ui/button';
import { Drawer } from '@brishstack/ui/drawer';

export default () => (
  <Drawer.Root>
    <Drawer.Trigger as={Button}>Open a dark one</Drawer.Trigger>
    <Drawer.Content class="mx-auto max-w-md bg-ink text-canvas">
      <Drawer.Title>Now playing</Drawer.Title>
      <p class="text-sm">Morning songs, 42 minutes</p>
    </Drawer.Content>
  </Drawer.Root>
);
```

## Good to know

- For phones, where the bottom of the screen is near the thumb. On a wide screen, a [Sheet](sheet.md) or a [Dialog](dialog.md) fits better.
- Pull the handle down to close. It is also a button, so pressing it, or Enter, does the same.
- The handle's name for screen readers is `Close`. In another language: `<Drawer.Root labels={{ close: '…' }}>`.
- Everything else is as in [Dialog](dialog.md).

<!-- Written by `npm run guides`. Change `scripts/words.mjs`, or the comments in the source. -->

## Parts

| Part | What it is |
| --- | --- |
| `Drawer.Root` | Holds all the others, and the state. |
| `Drawer.Trigger` | The button that opens it. |
| `Drawer.Content` | What opens. |
| `Drawer.Title` | The heading. |
| `Drawer.Description` | One or two sentences under the title. |
| `Drawer.Body` | The middle. It scrolls when there is no room. |
| `Drawer.Footer` | The buttons at the end. |
| `Drawer.Close` | A button that closes it. |

## Props

### Drawer.Root

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `defaultOpen` | `boolean` | `false` | Whether it is open at the start. |
| `onOpenChange` | `(open: boolean) => void` |  | Runs with `true` when it opens and `false` when it closes. |
| `modal` | `boolean` | `true` | Trap focus, lock page scroll and hide the page behind. |
| `closeOnEscape` | `boolean` | `true` | The Escape key closes it. |
| `closeOnOutsidePress` | `boolean` | `true` | A press beside it closes it. |
| `labels` | `{ close }` |  | Text the dialog adds itself. |
| `onOpenAutoFocus` | `(event: Event) => void` |  | Before focus moves in. `event.preventDefault()` leaves focus where it is. |
| `onCloseAutoFocus` | `(event: Event) => void` |  | Before focus returns to the trigger. `event.preventDefault()` leaves focus where it is. |
| `onEscapeKeyDown` | `(event: KeyboardEvent) => void` |  | Escape was pressed. `event.preventDefault()` keeps the dialog open. |
| `onPointerDownOutside` | `(event: FocusEvent \| PointerEvent) => void` |  | A press landed outside. `event.preventDefault()` keeps the dialog open. |
| `requireTitle` | `boolean` | `true` | A message in the console while you build, when there is no title. |
| `open` | `boolean` |  | The open state, when you own it. |

Every part also takes `class`, and what the element it draws takes, such as `id` and `onClick`.

## Keys

| Key | When | What it does |
| --- | --- | --- |
| Enter, Space | on the trigger | Opens the dialog. |
| Tab, Shift+Tab | inside a modal dialog | Moves focus, wrapping from the last element to the first and back. |
| Escape | dialog open | Closes it, unless `closeOnEscape` is off or the handler prevents it. |
| Enter, Space | on `Drawer.Close` | Closes it. |

## Change its look

### Values to change

Its look comes from these. Set one in [your theme](theming.md#change-a-value) for all components, or on this one with a class such as `[--radius-panel:0px]`.

| Value | What it is here |
| --- | --- |
| `--color-edge` | the border of a control |
| `--color-ink` | text |
| `--color-line` | thin lines |
| `--color-ring` | the ring of the focus |
| `--color-surface` | its background |
| `--radius-panel` | the corners of a panel |

### States

Put one of these before a class, and the class counts only then.

| Before a class | Counts while |
| --- | --- |
| `data-[state=closed]:` | it closes |
| `data-[state=open]:` | it is open |

### Your own copy

When classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](https://github.com/BrishStack/ui/blob/main/src/libraries/brishstack/drawer/index.tsx).

```sh
npx bsui add drawer
```
