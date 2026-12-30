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

## With other controls

`as` takes any control of this library:

```tsx live height=330
import { FormField } from '@brishstack/ui/form-field';
import { NumberInput } from '@brishstack/ui/number-input';
import { PasswordInput } from '@brishstack/ui/password-input';
import { Select } from '@brishstack/ui/select';

export default () => (
  <div class="grid w-full max-w-xs gap-4">
    <FormField
      as={NumberInput}
      label="Tickets"
      name="tickets"
      defaultValue={2}
      min={1}
    />
    <FormField as={PasswordInput} label="Password" name="password" />
    <Select.Root defaultValue="post">
      <FormField as={Select.Trigger} label="Delivery" />
      <Select.Content>
        <Select.Item value="post">By post</Select.Item>
        <Select.Item value="shop">In the shop</Select.Item>
      </Select.Content>
    </Select.Root>
  </div>
);
```

## Say what is wrong at the right time

An error while people still type is too early. Wait until they leave the field:

```tsx live height=180
import { signal } from '@brishstack/js';
import { FormField } from '@brishstack/ui/form-field';

export default () => {
  const [error, setError] = signal('');

  return (
    <FormField
      label="Web address"
      placeholder="https://"
      error={error() || undefined}
      onInput={() => setError('')}
      onBlur={(event) => {
        if (!event.currentTarget.value.startsWith('https://'))
          setError('It starts with https://');
      }}
      class="max-w-xs"
    />
  );
};
```

## Make it look different

`class` is for the whole field. Values of the theme reach the control inside it:

```tsx live height=170
import { FormField } from '@brishstack/ui/form-field';

export default () => (
  <FormField
    label="Nickname"
    name="nick"
    class="max-w-xs rounded-panel bg-soft p-4 [--color-edge:transparent] [--radius-control:0px]"
  />
);
```

For another order of the parts, build it from [Field](field.md).

## Good to know

- `class` is for the whole field; other props, such as `id`, go to the control. The label follows the `id`.
- `FormField` shows an error; it does not check anything.
- For a Select: `<Select.Root><FormField as={Select.Trigger} label="Roast" /><Select.Content>…</Select.Content></Select.Root>`.

<!-- Written by `npm run guides`. Change `scripts/words.mjs`, or the comments in the source. -->

## Props

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `label` | text or elements | needed | The name of the field, above it. |
| `hint` | text or elements |  | A quiet word after the label, such as `optional`. |
| `description` | text or elements |  | Help that is always there. |
| `error` | text or elements |  | What is wrong and how to fix it. While it is set, the field is marked as invalid. |

It also takes `class`, and what the element it draws takes, such as `id` and `onClick`.

## Change its look

### Your own copy

When classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](https://github.com/BrishStack/ui/blob/main/src/libraries/brishstack/form-field/index.tsx).

```sh
npx bsui add form-field
```
