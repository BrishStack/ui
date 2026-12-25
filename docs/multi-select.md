# MultiSelect

A field that opens a list to choose several options from, and shows them as tags.

```tsx live
import { FormField } from '@brishstack/ui/form-field';
import { MultiSelect } from '@brishstack/ui/multi-select';

const extras = [
  { value: 'milk', label: 'Milk' },
  { value: 'honey', label: 'Honey' },
  { value: 'ginger', label: 'Ginger', disabled: true },
];

export default () => (
  <FormField
    as={MultiSelect}
    label="Add"
    placeholder="Nothing"
    options={extras}
    defaultValue={['milk']}
    class="max-w-xs"
  />
);
```

## Props

| Prop | Values | Default |
| --- | --- | --- |
| `options` | `{ value, label, disabled? }[]` | required |
| `value`, `defaultValue` | a list of values | `[]` |
| `placeholder` | text while nothing is chosen |  |

## Good to know

- `options` is a list, because the tags need the words of what is chosen while the panel is closed.
- With a `name`, a form gets one entry for each value: read them with `formData.getAll(name)`.
- Alone, name it with `aria-label`.
- In another language: `` labels={{ remove: (label) => `Remove ${label}` }} ``.
