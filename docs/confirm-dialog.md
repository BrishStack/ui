# ConfirmDialog

Asks "are you sure" before something that cannot be undone, and waits until it is done.

```tsx live
import { Button } from '@brishstack/ui/button';
import { ConfirmDialog } from '@brishstack/ui/confirm-dialog';

const deleteOrders = () => new Promise((done) => setTimeout(done, 1000));

export default () => (
  <ConfirmDialog
    title="Delete 3 orders?"
    description="They cannot be brought back."
    action="Delete"
    phrase="delete"
    onConfirm={deleteOrders}
  >
    <ConfirmDialog.Trigger as={Button} variant="danger">
      Delete
    </ConfirmDialog.Trigger>
  </ConfirmDialog>
);
```

## Without a word to type

`phrase` is only for what is really bad to lose. Leave it out for the rest, and choose another `variant` when nothing is destroyed:

```tsx live
import { Button } from '@brishstack/ui/button';
import { ConfirmDialog } from '@brishstack/ui/confirm-dialog';

export default () => (
  <ConfirmDialog
    title="Send to 240 people?"
    description="They get it at once."
    action="Send"
    variant="primary"
    onConfirm={() => new Promise((done) => setTimeout(done, 800))}
  >
    <ConfirmDialog.Trigger as={Button}>Send the newsletter</ConfirmDialog.Trigger>
  </ConfirmDialog>
);
```

## When it goes wrong

Return `false` from `onConfirm`, and the dialog stays. Say what happened in `description`:

```tsx live
import { signal } from '@brishstack/js';
import { Button } from '@brishstack/ui/button';
import { ConfirmDialog } from '@brishstack/ui/confirm-dialog';

export default () => {
  const [problem, setProblem] = signal('');

  return (
    <ConfirmDialog
      title="Delete the photo?"
      description={problem() || 'It cannot be brought back.'}
      action="Delete"
      onConfirm={async () => {
        await new Promise((done) => setTimeout(done, 800));
        setProblem('We could not reach the server. Try again.');
        return false;
      }}
    >
      <ConfirmDialog.Trigger as={Button} variant="danger">
        Delete the photo
      </ConfirmDialog.Trigger>
    </ConfirmDialog>
  );
};
```

## Open it from anywhere

Without a trigger inside, hold `open`. That fits a menu, whose row is gone when the dialog comes:

```tsx live
import { signal } from '@brishstack/js';
import { Button } from '@brishstack/ui/button';
import { ConfirmDialog } from '@brishstack/ui/confirm-dialog';
import { DropdownMenu } from '@brishstack/ui/dropdown-menu';

export default () => {
  const [open, setOpen] = signal(false);

  return (
    <>
      <DropdownMenu.Root>
        <DropdownMenu.Trigger as={Button}>File</DropdownMenu.Trigger>
        <DropdownMenu.Content>
          <DropdownMenu.Item>Rename</DropdownMenu.Item>
          <DropdownMenu.Item variant="danger" onSelect={() => setOpen(true)}>
            Delete
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Root>
      <ConfirmDialog
        open={open()}
        onOpenChange={setOpen}
        title="Delete the file?"
        description="It cannot be brought back."
        action="Delete"
        onConfirm={() => {}}
      />
    </>
  );
};
```

## Good to know

- While the promise of `onConfirm` runs, the button shows it. Then the dialog closes.
- To keep the dialog open, return `false` from `onConfirm`: say what went wrong in `description`. If it throws, the dialog stays open too, and the error is still yours to handle.
- Without a trigger inside, open it yourself with `open` and `onOpenChange`.
- In another language: `labels={{ cancel: '…', phrase: (word) => <>…</> }}`.

<!-- Written by `npm run guides`. Change `scripts/words.mjs`, or the comments in the source. -->

## Props

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `title` | text or elements | needed | The question. Name what it is about: "Delete the Assam order?" |
| `description` | text or elements | needed | What will happen. Screen readers read it with the title. |
| `action` | text or elements | needed | What the main button says and does: `Delete`, not `OK`. |
| `variant` | `'danger'`, `'ghost'`, `'outline'`, `'primary'`, `'soft'` | `'danger'` | `danger` makes the main button red. |
| `phrase` | `string` |  | A word to type first, for what cannot be undone. |
| `onConfirm` | `() => unknown` | needed | While its promise runs, the button shows that. `false`, or a failure, keeps the dialog open. |
| `open` | `boolean` |  | Whether it is open, when you hold that yourself. Use it with `onOpenChange`. |
| `defaultOpen` | `boolean` | `false` | Whether it is open at the start. |
| `onOpenChange` | `(open: boolean) => void` |  | Runs with `true` when it opens and `false` when it closes. |
| `labels` | `{ cancel, phrase }` |  | The words that it says itself, for another language. |

It also takes `class`, and what the element it draws takes, such as `id` and `onClick`.

## Keys

| Key | What it does |
| --- | --- |
| Enter, Space | On the focused button: Cancel closes, Action runs and closes. |
| Tab, Shift+Tab | Moves focus inside the dialog, wrapping around. |
| Escape | Closes it, as Cancel does. |

## Change its look

### Your own copy

When classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](https://github.com/BrishStack/ui/blob/main/src/libraries/brishstack/confirm-dialog/index.tsx).

```sh
npx bsui add confirm-dialog
```
