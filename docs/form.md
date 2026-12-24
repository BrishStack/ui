# Form

```tsx
import { Form } from '@brishstack/ui/form';

<Form.Root onSubmit={save}>
  <Form.Row>
    <FormField label="First name" name="first" />
    <FormField label="Last name" name="last" />
  </Form.Row>
  <Form.Actions>
    <Button type="submit" variant="primary">Save</Button>
  </Form.Actions>
</Form.Root>
```

- It is only the layout of a plain `<form>`. Call `event.preventDefault()` to handle the data yourself.
- `Row` puts fields under each other where there is no room beside.
