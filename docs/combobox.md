# Combobox

A text field that finds one option of many while people type. For a short list, a [Select](select.md) is enough.

```tsx live
import { Combobox } from '@brishstack/ui/combobox';

export default () => (
  <Combobox.Root>
    <Combobox.Input
      aria-label="Tea"
      placeholder="Type to find one"
      class="max-w-xs"
    />
    <Combobox.Content empty="No such tea">
      <Combobox.Item value="assam">Assam</Combobox.Item>
      <Combobox.Item value="darjeeling">Darjeeling</Combobox.Item>
      <Combobox.Item value="cedar">Cedar smoked</Combobox.Item>
      <Combobox.Item value="mint">Mint</Combobox.Item>
    </Combobox.Content>
  </Combobox.Root>
);
```

## Good to know

- To hold the choice yourself, give `value` and `onValueChange`. Otherwise `defaultValue` says where it starts.
- The items filter themselves, and what was typed is marked in them.
- `filter={(text, query) => …}` on `Root` compares your own way. With `filter={false}` all items stay: load them yourself from `onInputValueChange`. Then also give `defaultInputValue`, the text of a value whose item is not loaded.
- An item with more than text needs `textValue`: what to search in, and what the field says once it is chosen.
- Editing the text after choosing drops the choice: the value is `''` until another is chosen. `required` with a `name` stops a form without one.
- With a label and an error: `<Combobox.Root><FormField as={Combobox.Input} label="Tea" /><Combobox.Content>…</Combobox.Content></Combobox.Root>`.

`Root` takes the other props of [the primitive](https://github.com/BrishStack/primitives/blob/main/docs/combobox.md) too.
