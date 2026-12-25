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

## Good to know

- For a question that must be answered: there is no cross, and a press outside does nothing. For anything else, use a [Dialog](dialog.md).
- `Title` and `Description` are both needed: screen readers read them when it opens.
- Focus starts on `Cancel`, the safe answer. Escape is the same as `Cancel`.
- `Action` closes the dialog. Call `event.preventDefault()` in its `onClick` to keep it open.
- For "are you sure", [ConfirmDialog](confirm-dialog.md) is shorter.
