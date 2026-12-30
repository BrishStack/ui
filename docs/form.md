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

## Check it, and show what is wrong

The browser checks `required`, `type` and `min` by itself. For your own rules, check when it is sent and give each [FormField](form-field.md) its `error`:

```tsx live height=330
import { Show, signal } from '@brishstack/js';
import { Button } from '@brishstack/ui/button';
import { Form } from '@brishstack/ui/form';
import { FormField } from '@brishstack/ui/form-field';
import { Text } from '@brishstack/ui/text';

export default () => {
  const [errors, setErrors] = signal<{ name?: string; age?: string }>({});
  const [saved, setSaved] = signal(false);
  const save = (event: SubmitEvent & { currentTarget: HTMLFormElement }) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const next: { name?: string; age?: string } = {};
    if (!data.get('name')) next.name = 'Write your name.';
    if (Number(data.get('age')) < 18) next.age = 'You must be 18 or older.';
    setErrors(next);
    setSaved(!next.name && !next.age);
  };

  return (
    <Form.Root novalidate onSubmit={save} class="max-w-sm">
      <FormField label="Name" name="name" error={errors().name} />
      <FormField label="Age" name="age" inputmode="numeric" error={errors().age} />
      <Form.Actions>
        <Show when={saved()}>
          <Text role="status" tone="success">
            Saved
          </Text>
        </Show>
        <Button type="submit" variant="primary">
          Save
        </Button>
      </Form.Actions>
    </Form.Root>
  );
};
```

## All kinds of controls

Everything with a `name` is sent, whatever it looks like:

```tsx live height=470
import { signal } from '@brishstack/js';
import { Button } from '@brishstack/ui/button';
import { Checkbox } from '@brishstack/ui/checkbox';
import { Form } from '@brishstack/ui/form';
import { FormField } from '@brishstack/ui/form-field';
import { NumberInput } from '@brishstack/ui/number-input';
import { Select } from '@brishstack/ui/select';
import { Text } from '@brishstack/ui/text';
import { Textarea } from '@brishstack/ui/textarea';

export default () => {
  const [sent, setSent] = signal('');

  return (
    <Form.Root
      class="max-w-sm"
      onSubmit={(event) => {
        event.preventDefault();
        setSent(
          [...new FormData(event.currentTarget)]
            .map(([name, value]) => `${name}: ${value}`)
            .join(', '),
        );
      }}
    >
      <Select.Root name="room" defaultValue="double">
        <FormField as={Select.Trigger} label="Room" />
        <Select.Content>
          <Select.Item value="single">Single</Select.Item>
          <Select.Item value="double">Double</Select.Item>
        </Select.Content>
      </Select.Root>
      <FormField
        as={NumberInput}
        label="Guests"
        name="guests"
        defaultValue={2}
        min={1}
      />
      <FormField as={Textarea} label="Wishes" name="wishes" hint="optional" />
      <Checkbox name="breakfast" defaultChecked>
        With breakfast
      </Checkbox>
      <Form.Actions class="justify-start">
        <Button type="submit" variant="primary">
          Book
        </Button>
      </Form.Actions>
      <Text role="status" size="sm" tone="quiet">
        {sent()}
      </Text>
    </Form.Root>
  );
};
```

## Make it look different

```tsx live height=250
import { Button } from '@brishstack/ui/button';
import { Form } from '@brishstack/ui/form';
import { FormField } from '@brishstack/ui/form-field';

export default () => (
  <Form.Root class="max-w-sm gap-6 rounded-panel bg-soft p-5">
    <FormField label="Email" type="email" name="email" />
    <Form.Actions class="grid justify-stretch">
      <Button type="submit" variant="primary">
        Sign in
      </Button>
    </Form.Actions>
  </Form.Root>
);
```

## Good to know

- It is only the layout of a plain `<form>`. Call `event.preventDefault()` to handle the data yourself.
- `Row` puts fields under each other where there is no room beside.

<!-- Written by `npm run guides`. Change `scripts/words.mjs`, or the comments in the source. -->

## Parts

| Part | What it is |
| --- | --- |
| `Form.Root` | The `<form>`. |
| `Form.Row` | Fields beside each other, where there is room. |
| `Form.Actions` | The buttons at the end. |

## Props

Every part also takes `class`, and what the element it draws takes, such as `id` and `onClick`.

## Change its look

### Your own copy

When classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](https://github.com/BrishStack/ui/blob/main/src/libraries/brishstack/form/index.tsx).

```sh
npx bsui add form
```
