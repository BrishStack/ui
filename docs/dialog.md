# Dialog

A window over the middle of the page, for a short task that the rest of the page waits for.

```tsx live
import { Button } from '@brishstack/ui/button';
import { Dialog } from '@brishstack/ui/dialog';
import { FormField } from '@brishstack/ui/form-field';

export default () => (
  <Dialog.Root>
    <Dialog.Trigger as={Button}>Edit profile</Dialog.Trigger>
    <Dialog.Content>
      <Dialog.Title>Edit profile</Dialog.Title>
      <Dialog.Description>Everyone on the team sees this.</Dialog.Description>
      <Dialog.Body>
        <FormField label="Name" name="name" value="Nadia Rahman" />
        <FormField label="Phone" name="phone" type="tel" hint="optional" />
      </Dialog.Body>
      <Dialog.Footer>
        <Dialog.Close as={Button}>Cancel</Dialog.Close>
        <Dialog.Close as={Button} variant="primary">
          Save changes
        </Dialog.Close>
      </Dialog.Footer>
    </Dialog.Content>
  </Dialog.Root>
);
```

`Content` brings its own backdrop and close button.

## Close it when the work is done

`Dialog.Close` closes at once. To wait for a server, hold `open` and use a plain [Button](button.md):

```tsx live
import { signal } from '@brishstack/js';
import { Button } from '@brishstack/ui/button';
import { Dialog } from '@brishstack/ui/dialog';
import { FormField } from '@brishstack/ui/form-field';

export default () => {
  const [open, setOpen] = signal(false);
  const [busy, setBusy] = signal(false);
  const save = (event: SubmitEvent) => {
    event.preventDefault();
    setBusy(true);
    setTimeout(() => {
      setBusy(false);
      setOpen(false);
    }, 1000);
  };

  return (
    <Dialog.Root open={open()} onOpenChange={setOpen}>
      <Dialog.Trigger as={Button}>New project</Dialog.Trigger>
      <Dialog.Content size="sm">
        <Dialog.Title>New project</Dialog.Title>
        <form class="grid gap-4" onSubmit={save}>
          <FormField label="Name" name="name" required />
          <Dialog.Footer>
            <Dialog.Close as={Button}>Cancel</Dialog.Close>
            <Button type="submit" variant="primary" loading={busy()}>
              Create
            </Button>
          </Dialog.Footer>
        </form>
      </Dialog.Content>
    </Dialog.Root>
  );
};
```

## A long text

`Body` scrolls, and the title and the buttons stay where they are:

```tsx live
import { For } from '@brishstack/js';
import { Button } from '@brishstack/ui/button';
import { Dialog } from '@brishstack/ui/dialog';
import { Text } from '@brishstack/ui/text';

export default () => (
  <Dialog.Root>
    <Dialog.Trigger as={Button}>Read the rules</Dialog.Trigger>
    <Dialog.Content>
      <Dialog.Title>House rules</Dialog.Title>
      <Dialog.Body>
        <For each={Array.from({ length: 24 }, (_, index) => index + 1)}>
          {(rule) => <Text>{rule}. Leave the kitchen as you found it.</Text>}
        </For>
      </Dialog.Body>
      <Dialog.Footer>
        <Dialog.Close as={Button} variant="primary">
          I agree
        </Dialog.Close>
      </Dialog.Footer>
    </Dialog.Content>
  </Dialog.Root>
);
```

## Make it look different

`size` is `sm`, `md` or `lg`; a class sets any other width. `closeButton={false}` takes the cross away, so leave another way out:

```tsx live
import { Button } from '@brishstack/ui/button';
import { Dialog } from '@brishstack/ui/dialog';

export default () => (
  <Dialog.Root>
    <Dialog.Trigger as={Button}>Welcome</Dialog.Trigger>
    <Dialog.Content
      closeButton={false}
      class="max-w-xs rounded-none border-t-4 border-primary text-center"
    >
      <Dialog.Title class="text-xl">Welcome</Dialog.Title>
      <Dialog.Description>Good that you are here.</Dialog.Description>
      <Dialog.Close as={Button} variant="primary">
        Start
      </Dialog.Close>
    </Dialog.Content>
  </Dialog.Root>
);
```

## Good to know

- `Title` is required: it names the dialog for screen readers.
- `Body` scrolls when the dialog is taller than the screen, while the title and the footer stay in view.
- `Close` closes at once. To wait until something is saved, use a [Button](button.md) and hold `open` yourself.
- For filters or details beside the page, use a [Sheet](sheet.md); on a phone, a [Drawer](drawer.md). For a question, use an [AlertDialog](alert-dialog.md).
- In another language, rename the close button: `<Dialog.Root labels={{ close: 'বন্ধ করুন' }}>`.
- Opening and closing animate, unless the visitor's device asks for less motion.

<!-- Written by `npm run guides`. Change `scripts/words.mjs`, or the comments in the source. -->

## Parts

| Part | What it is |
| --- | --- |
| `Dialog.Root` | Holds all the others, and the state. |
| `Dialog.Trigger` | The button that opens it. |
| `Dialog.Content` | What opens. |
| `Dialog.Title` | The heading. |
| `Dialog.Description` | One or two sentences under the title. |
| `Dialog.Body` | The middle. It scrolls when there is no room. |
| `Dialog.Footer` | The buttons at the end. |
| `Dialog.Close` | A button that closes it. |

## Props

### Dialog.Root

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

### Dialog.Content

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `closeButton` | `boolean` | `true` | The cross in the corner. Leave it out only when there is another way to close. |
| `size` | `'sm'`, `'md'`, `'lg'` | `'md'` | How wide it is. |

Every part also takes `class`, and what the element it draws takes, such as `id` and `onClick`.

## Keys

| Key | When | What it does |
| --- | --- | --- |
| Enter, Space | on the trigger | Opens the dialog. |
| Tab, Shift+Tab | inside a modal dialog | Moves focus, wrapping from the last element to the first and back. |
| Escape | dialog open | Closes it, unless `closeOnEscape` is off or the handler prevents it. |
| Enter, Space | on `Dialog.Close` | Closes it. |

## Change its look

### Values to change

Its look comes from these. Set one in [your theme](theming.md#change-a-value) for all components, or on this one with a class such as `[--radius-panel:0px]`.

| Value | What it is here |
| --- | --- |
| `--color-ink` | text |
| `--color-line` | thin lines |
| `--color-quiet` | quiet text |
| `--color-surface` | its background |
| `--radius-panel` | the corners of a panel |

### States

Put one of these before a class, and the class counts only then.

| Before a class | Counts while |
| --- | --- |
| `data-[state=closed]:` | it closes |
| `data-[state=open]:` | it is open |

### Your own copy

When classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](https://github.com/BrishStack/ui/blob/main/src/libraries/brishstack/dialog/index.tsx).

```sh
npx bsui add dialog
```
