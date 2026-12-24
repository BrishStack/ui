# Combobox

```tsx
import { Combobox } from '@brishstack/ui/combobox';

<Combobox.Root value={tea()} onValueChange={setTea}>
  <Combobox.Input aria-label="Tea" placeholder="Type to find one" />
  <Combobox.Content empty="No such tea">
    <Combobox.Item value="dj">Darjeeling</Combobox.Item>
    <Combobox.Item value="cs">Cedar smoked</Combobox.Item>
  </Combobox.Content>
</Combobox.Root>
```

- The items filter themselves, and what was typed is marked in them.
- `filter={(text, query) => …}` on `Root` compares your own way. With `filter={false}` all items stay: load them yourself from `onInputValueChange`. Then also give `defaultInputValue`, the text of a value whose item is not loaded.
- An item with more than text needs `textValue`, the words to search in.
- Editing the text after choosing drops the choice: the value is `''` until another is chosen. `required` with a `name` stops a form without one.
- With a label and an error: `<Combobox.Root><FormField as={Combobox.Input} label="Tea" /><Combobox.Content>…</Combobox.Content></Combobox.Root>`.

`Root` takes the other props of [the primitive](https://github.com/BrishStack/primitives/blob/main/docs/combobox.md) too.
