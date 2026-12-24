# Button

```tsx
import { Button } from '@brishstack/ui/button';

<Button variant="primary" onClick={save}>Save changes</Button>
<Button as="a" href="/shop">Visit the shop</Button>
<Button size="sm" variant="ghost" aria-label="Close" class="size-8 p-0"><CloseIcon /></Button>
```

| Prop | Values | Default |
| --- | --- | --- |
| `variant` | `primary`, `outline`, `soft`, `ghost`, `danger` | `outline` |
| `size` | `sm`, `md`, `lg` | `md` |
| `loading` | boolean | `false` |

Everything a `<button>` accepts works too.

- `type` is `button`, so a button in a form submits only when you write `type="submit"`.
- `loading` shows a spinner and ignores presses, submitting included. The button keeps its label and the focus, and screen readers hear that it is busy.
- Use one `primary` button in a view, for the main action. Name `danger` buttons after what they do: "Delete account", not "OK".
- A button with only an icon needs `aria-label`.

`buttonClass({ variant, size, class })` returns the classes, for markup that is not a component.
