# FormField

```tsx
import { FormField } from '@brishstack/ui/form-field';

<FormField label="Email" type="email" name="email" description="We send the receipt here." error={error()} />
<FormField as={Textarea} label="Note" hint="optional" />
```

| Prop | Values | Default |
| --- | --- | --- |
| `label` | the name | required |
| `hint` | a quiet word after it |  |
| `description` | help that is always there |  |
| `error` | what is wrong and how to fix it; marks the field as invalid |  |

- `class` is for the whole field; other props go to the control.
- `FormField` shows an error; it does not check anything.
- For a Select: `<Select.Root><FormField as={Select.Trigger} label="Roast" /><Select.Content>…</Select.Content></Select.Root>`.
