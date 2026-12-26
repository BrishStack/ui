# Button

Makes something happen on this page, such as saving or sending. What leads to another page is a [Link](link.md).

```tsx live
import { signal } from '@brishstack/js';
import { Button } from '@brishstack/ui/button';

export default () => {
  const [saving, setSaving] = signal(false);
  const save = () => {
    setSaving(true);
    setTimeout(() => setSaving(false), 1500);
  };

  return (
    <>
      <Button variant="primary" loading={saving()} onClick={save}>
        Save changes
      </Button>
      <Button>Print</Button>
      <Button variant="soft">Copy</Button>
      <Button variant="ghost">Cancel</Button>
      <Button variant="danger">Delete order</Button>
    </>
  );
};
```

## Props

| Prop | Values | Default |
| --- | --- | --- |
| `variant` | `primary`, `outline`, `soft`, `ghost`, `danger` | `outline` |
| `size` | `sm`, `md`, `lg` | `md` |
| `loading` | boolean | `false` |

Everything a `<button>` accepts works too.

## Good to know

- `type` is `button`, so a button in a form submits only when you write `type="submit"`.
- `loading` shows a spinner in place of the text, and ignores presses, submitting included. The button keeps its size, its name and the focus, and screen readers hear that it is busy.
- Use one `primary` button in a view, for the main action. Name `danger` buttons after what they do: "Delete account", not "OK".
- `<Button as="a" href="/shop">` is a link that looks like a button.
- For a button with only an icon, use an [IconButton](icon-button.md).

`buttonClass({ variant, size, class })` returns the classes, for markup that is not a component.
