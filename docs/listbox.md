# Listbox

A list that is always open, to choose one or several options from.

```tsx live
import { Listbox } from '@brishstack/ui/listbox';

export default () => (
  <Listbox.Root aria-label="Size" defaultValue="m" class="max-w-xs">
    <Listbox.Item value="s">Small, 50 g</Listbox.Item>
    <Listbox.Item value="m">Medium, 100 g</Listbox.Item>
    <Listbox.Item value="l">Large, 250 g</Listbox.Item>
  </Listbox.Root>
);
```

## Good to know

- To hold the choice yourself, give `value` and `onValueChange`. Otherwise `defaultValue` says where it starts.
- With `type="multiple"`, values are lists and each row has a box.
- `name` adds the choice to a form.
- A long list scrolls when you limit its height: `class="max-h-60"`.
- When the list should open and close, use a [Select](select.md) or a [MultiSelect](multi-select.md).
