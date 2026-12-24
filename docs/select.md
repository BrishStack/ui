# Select

```tsx
import { Select } from '@brishstack/ui/select';

<Select.Root value={roast()} onValueChange={setRoast}>
  <Select.Trigger aria-label="Roast" placeholder="Pick a roast" />
  <Select.Content>
    <Select.Item value="light">Light</Select.Item>
    <Select.Item value="medium">Medium</Select.Item>
    <Select.Item value="dark" disabled>Dark, sold out</Select.Item>
  </Select.Content>
</Select.Root>;
```

- `Trigger` needs a name: a label, or `aria-label`. It shows the chosen option's text, or `placeholder`. Give it children to show something else, with `Select.Value` for the text.
- The button fills its container. Set a width with a class: `<Select.Trigger class="w-60">`.
- The list opens above when there is no room below, and its pointed corner follows.

`Root` takes the props of [the primitive](https://github.com/BrishStack/primitives/blob/main/docs/select.md), such as `name` for forms, `defaultValue` and `disabled`.
