# Dialog

```tsx
import { Button } from '@brishstack/ui/button';
import { Dialog } from '@brishstack/ui/dialog';

<Dialog.Root>
  <Dialog.Trigger as={Button}>Edit profile</Dialog.Trigger>
  <Dialog.Content>
    <Dialog.Title>Edit profile</Dialog.Title>
    <Dialog.Description>Everyone on the team sees this.</Dialog.Description>
    <Dialog.Body>…</Dialog.Body>
    <Dialog.Footer>
      <Dialog.Close as={Button}>Cancel</Dialog.Close>
      <Button variant="primary" onClick={save}>Save changes</Button>
    </Dialog.Footer>
  </Dialog.Content>
</Dialog.Root>;
```

`Content` brings its own backdrop and close button.

| Prop of `Content` | Values | Default |
| --- | --- | --- |
| `size` | `sm`, `md`, `lg` | `md` |
| `closeButton` | boolean | `true` |

- `Title` is required: it names the dialog for screen readers.
- `Body` scrolls when the dialog is taller than the screen, while the title and the footer stay in view.
- In another language, rename the close button: `<Dialog.Root labels={{ close: 'বন্ধ করুন' }}>`.
- Opening and closing animate, unless the visitor's device asks for less motion.

`Root`, `Trigger` and `Close` take the props of [the primitive](https://github.com/BrishStack/primitives/blob/main/docs/dialog.md), such as `open`, `defaultOpen` and `onOpenChange`.
