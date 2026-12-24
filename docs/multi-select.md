# MultiSelect

```tsx
import { MultiSelect } from '@brishstack/ui/multi-select';

<FormField
  as={MultiSelect}
  label="Add"
  options={[
    { value: 'milk', label: 'Milk' },
    { value: 'honey', label: 'Honey' },
    { value: 'ginger', label: 'Ginger', disabled: true },
  ]}
  value={extras()}
  onValueChange={setExtras}
/>
```

| Prop | Values | Default |
| --- | --- | --- |
| `options` | `{ value, label, disabled? }[]` | required |
| `value`, `defaultValue` | a list of values | `[]` |
| `placeholder` | text while nothing is chosen |  |

- `options` is a list, because the tags need the words of what is chosen while the panel is closed.
- With a `name`, a form gets one entry for each value: read them with `formData.getAll(name)`.
- Alone, name it with `aria-label`.
- In another language: `labels={{ remove: (label) => `Remove ${label}` }}`.
