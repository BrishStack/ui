# Select

A button that opens a list to choose one option from.

```tsx live
import { Select } from '@brishstack/ui/select';

export default () => (
  <Select.Root defaultValue="medium">
    <Select.Trigger aria-label="Roast" class="w-60" />
    <Select.Content>
      <Select.Item value="light">Light</Select.Item>
      <Select.Item value="medium">Medium</Select.Item>
      <Select.Item value="dark" disabled>
        Dark, sold out
      </Select.Item>
    </Select.Content>
  </Select.Root>
);
```

## Good to know

- `Trigger` needs a name: a label, or `aria-label`. It shows the chosen option's text, or `placeholder`. Give it children to show something else, with `Select.Value` for the text.
- To hold the choice yourself, give `value` and `onValueChange`. Otherwise `defaultValue` says where it starts.
- The button fills its container. Set a width with a class: `<Select.Trigger class="w-60">`.
- The list opens above when there is no room below, and its pointed corner follows.
- To find one of many by typing, use a [Combobox](combobox.md). For a long, plain list on a phone, use a [NativeSelect](native-select.md).

`Root` takes the props of [the primitive](https://github.com/BrishStack/primitives/blob/main/docs/select.md), such as `name` for forms, `defaultValue` and `disabled`.
