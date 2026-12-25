# Form

The layout of a form: its fields under or beside each other, and its buttons at the end.

```tsx live height=250
import { signal } from '@brishstack/js';
import { Button } from '@brishstack/ui/button';
import { Form } from '@brishstack/ui/form';
import { FormField } from '@brishstack/ui/form-field';
import { Text } from '@brishstack/ui/text';

export default () => {
  const [saved, setSaved] = signal('');
  const save = (event: SubmitEvent & { currentTarget: HTMLFormElement }) => {
    event.preventDefault();
    setSaved(`Saved: ${new FormData(event.currentTarget).get('first')}`);
  };

  return (
    <Form.Root onSubmit={save} class="max-w-md">
      <Form.Row>
        <FormField label="First name" name="first" required />
        <FormField label="Last name" name="last" />
      </Form.Row>
      <Form.Actions>
        <Text role="status" tone="quiet">
          {saved()}
        </Text>
        <Button type="submit" variant="primary">
          Save
        </Button>
      </Form.Actions>
    </Form.Root>
  );
};
```

## Good to know

- It is only the layout of a plain `<form>`. Call `event.preventDefault()` to handle the data yourself.
- `Row` puts fields under each other where there is no room beside.
