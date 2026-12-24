# Listbox

```tsx
import { Listbox } from '@brishstack/ui/listbox';

<Listbox.Root aria-label="Size" defaultValue="m" onValueChange={setSize}>
  <Listbox.Item value="s">Small, 50 g</Listbox.Item>
  <Listbox.Item value="m">Medium, 100 g</Listbox.Item>
</Listbox.Root>
```

- With `type="multiple"`, values are lists and each row has a box.
- `name` adds the choice to a form.
- A long list scrolls when you limit its height: `class="max-h-60"`.
- When the list should open and close, use a [Select](select.md) or a [MultiSelect](multi-select.md).
