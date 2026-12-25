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

## Props

| Prop of `Content` | Values | Default |
| --- | --- | --- |
| `size` | `sm`, `md`, `lg` | `md` |
| `closeButton` | boolean | `true` |

## Good to know

- `Title` is required: it names the dialog for screen readers.
- `Body` scrolls when the dialog is taller than the screen, while the title and the footer stay in view.
- `Close` closes at once. To wait until something is saved, use a [Button](button.md) and hold `open` yourself.
- For filters or details beside the page, use a [Sheet](sheet.md); on a phone, a [Drawer](drawer.md). For a question, use an [AlertDialog](alert-dialog.md).
- In another language, rename the close button: `<Dialog.Root labels={{ close: 'বন্ধ করুন' }}>`.
- Opening and closing animate, unless the visitor's device asks for less motion.

`Root`, `Trigger` and `Close` take the props of [the primitive](https://github.com/BrishStack/primitives/blob/main/docs/dialog.md), such as `open`, `defaultOpen` and `onOpenChange`.
