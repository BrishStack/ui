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

## Props

| Prop | Values | Default |
| --- | --- | --- |
| `title`, `description` | what is asked, and what will happen | required |
| `action` | the word on the button: what it does, not `OK` | required |
| `onConfirm` | a function; it may return a promise | required |
| `variant` | as in [Button](button.md) | `danger` |
| `phrase` | a word to type first |  |

## Good to know

- While the promise of `onConfirm` runs, the button shows it. Then the dialog closes.
- To keep the dialog open, return `false` from `onConfirm`: say what went wrong in `description`. If it throws, the dialog stays open too, and the error is still yours to handle.
- Without a trigger inside, open it yourself with `open` and `onOpenChange`.
- In another language: `labels={{ cancel: '…', phrase: (word) => <>…</> }}`.
