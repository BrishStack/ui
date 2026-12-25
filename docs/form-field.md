# FormField

A control with its label, help and error, in one component.

```tsx live height=310
import { signal } from '@brishstack/js';
import { FormField } from '@brishstack/ui/form-field';
import { Textarea } from '@brishstack/ui/textarea';

export default () => {
  const [email, setEmail] = signal('nadia');

  return (
    <div class="grid w-full max-w-sm gap-4">
      <FormField
        label="Email"
        type="email"
        name="email"
        description="We send the receipt here."
        value={email()}
        onInput={(event) => setEmail(event.currentTarget.value)}
        error={
          email().includes('@') ? undefined : 'Write the whole address, with an @.'
        }
      />
      <FormField as={Textarea} label="Note" hint="optional" name="note" />
    </div>
  );
};
```

## Props

| Prop | Values | Default |
| --- | --- | --- |
| `label` | the name | required |
| `hint` | a quiet word after it |  |
| `description` | help that is always there |  |
| `error` | what is wrong and how to fix it; marks the field as invalid |  |

## Good to know

- `class` is for the whole field; other props go to the control.
- `FormField` shows an error; it does not check anything.
- For a Select: `<Select.Root><FormField as={Select.Trigger} label="Roast" /><Select.Content>…</Select.Content></Select.Root>`.
