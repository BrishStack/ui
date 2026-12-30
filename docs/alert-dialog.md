# AlertDialog

A dialog that asks one question and stays until it is answered, such as whether to leave without saving.

```tsx live
import { AlertDialog } from '@brishstack/ui/alert-dialog';
import { Button } from '@brishstack/ui/button';

export default () => (
  <AlertDialog.Root>
    <AlertDialog.Trigger as={Button}>Leave</AlertDialog.Trigger>
    <AlertDialog.Content>
      <AlertDialog.Title>Leave without saving?</AlertDialog.Title>
      <AlertDialog.Description>
        Your changes to this order will be lost.
      </AlertDialog.Description>
      <AlertDialog.Footer>
        <AlertDialog.Cancel as={Button}>Stay</AlertDialog.Cancel>
        <AlertDialog.Action as={Button} variant="primary">
          Leave
        </AlertDialog.Action>
      </AlertDialog.Footer>
    </AlertDialog.Content>
  </AlertDialog.Root>
);
```

## Do something, and then close

`Action` closes the dialog by itself. To wait for a server first, hold `open`, stop that with `event.preventDefault()`, and close when the work is done:

```tsx live
import { signal } from '@brishstack/js';
import { AlertDialog } from '@brishstack/ui/alert-dialog';
import { Button } from '@brishstack/ui/button';

export default () => {
  const [open, setOpen] = signal(false);
  const [busy, setBusy] = signal(false);
  const leave = (event: Event) => {
    event.preventDefault();
    setBusy(true);
    setTimeout(() => {
      setBusy(false);
      setOpen(false);
    }, 1200);
  };

  return (
    <AlertDialog.Root open={open()} onOpenChange={setOpen}>
      <AlertDialog.Trigger as={Button}>Leave the team</AlertDialog.Trigger>
      <AlertDialog.Content size="sm">
        <AlertDialog.Title>Leave the team?</AlertDialog.Title>
        <AlertDialog.Description>
          You will need a new invitation to come back.
        </AlertDialog.Description>
        <AlertDialog.Footer>
          <AlertDialog.Cancel as={Button}>Stay</AlertDialog.Cancel>
          <AlertDialog.Action
            as={Button}
            variant="danger"
            loading={busy()}
            onClick={leave}
          >
            Leave
          </AlertDialog.Action>
        </AlertDialog.Footer>
      </AlertDialog.Content>
    </AlertDialog.Root>
  );
};
```

## Make it look different

`size` is `sm`, `md` or `lg`. Classes on the parts do the rest. Here everything is in the middle, and the buttons share the width:

```tsx live
import { AlertDialog } from '@brishstack/ui/alert-dialog';
import { Button } from '@brishstack/ui/button';

export default () => (
  <AlertDialog.Root>
    <AlertDialog.Trigger as={Button}>Sign out</AlertDialog.Trigger>
    <AlertDialog.Content size="sm" class="text-center">
      <AlertDialog.Title>Sign out of this device?</AlertDialog.Title>
      <AlertDialog.Description>Your work is saved.</AlertDialog.Description>
      <AlertDialog.Footer class="grid grid-cols-2">
        <AlertDialog.Cancel as={Button}>Cancel</AlertDialog.Cancel>
        <AlertDialog.Action as={Button} variant="primary">
          Sign out
        </AlertDialog.Action>
      </AlertDialog.Footer>
    </AlertDialog.Content>
  </AlertDialog.Root>
);
```

## Good to know

- For a question that must be answered: there is no cross, and a press outside does nothing. For anything else, use a [Dialog](dialog.md).
- `Title` and `Description` are both needed: screen readers read them when it opens.
- Focus starts on `Cancel`, the safe answer. Escape is the same as `Cancel`.
- `Action` closes the dialog. Call `event.preventDefault()` in its `onClick` to keep it open.
- For "are you sure", [ConfirmDialog](confirm-dialog.md) is shorter.

<!-- Written by `npm run guides`. Change `scripts/words.mjs`, or the comments in the source. -->

## Parts

| Part | What it is |
| --- | --- |
| `AlertDialog.Root` | Holds all the others, and the state. |
| `AlertDialog.Trigger` | The button that opens it. |
| `AlertDialog.Content` | What opens. |
| `AlertDialog.Title` | The heading. |
| `AlertDialog.Description` | One or two sentences under the title. |
| `AlertDialog.Body` | The middle. It scrolls when there is no room. |
| `AlertDialog.Footer` | The buttons at the end. |
| `AlertDialog.Cancel` | Closes it, and nothing happens. It gets the focus first. |
| `AlertDialog.Action` | Does it, and closes. |

## Props

### AlertDialog.Root

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `defaultOpen` | `boolean` | `false` | Whether it is open at the start. |
| `onOpenChange` | `(open: boolean) => void` |  | Runs with `true` when it opens and `false` when it closes. |
| `closeOnEscape` | `boolean` | `true` | The Escape key closes it. |
| `labels` | `{ close }` |  | Text the dialog adds itself. |
| `onOpenAutoFocus` | `(event: Event) => void` |  | Before focus moves in. `event.preventDefault()` leaves focus where it is. |
| `onCloseAutoFocus` | `(event: Event) => void` |  | Before focus returns to the trigger. `event.preventDefault()` leaves focus where it is. |
| `onEscapeKeyDown` | `(event: KeyboardEvent) => void` |  | Escape was pressed. `event.preventDefault()` keeps the dialog open. |
| `onPointerDownOutside` | `(event: FocusEvent \| PointerEvent) => void` |  | A press landed outside. `event.preventDefault()` keeps the dialog open. |
| `requireTitle` | `boolean` | `true` | A message in the console while you build, when there is no title. |
| `open` | `boolean` |  | The open state, when you own it. |

### AlertDialog.Content

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `size` | `'sm'`, `'md'`, `'lg'` | `'md'` | How wide it is. |

Every part also takes `class`, and what the element it draws takes, such as `id` and `onClick`.

## Keys

| Key | What it does |
| --- | --- |
| Enter, Space | On the focused button: Cancel closes, Action runs and closes. |
| Tab, Shift+Tab | Moves focus inside the dialog, wrapping around. |
| Escape | Closes it, as Cancel does. |

## Change its look

### Your own copy

When classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](https://github.com/BrishStack/ui/blob/main/src/libraries/brishstack/alert-dialog/index.tsx).

```sh
npx bsui add alert-dialog
```
