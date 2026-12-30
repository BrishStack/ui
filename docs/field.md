# Field

The label, help and error around a control, as parts that you put in your own order.

```tsx live
import { signal } from '@brishstack/js';
import { Field } from '@brishstack/ui/field';
import { Textarea } from '@brishstack/ui/textarea';

export default () => {
  const [note, setNote] = signal('Ring twice, please.');

  return (
    <Field.Root invalid={note().length > 40} class="max-w-sm">
      <Field.Label>Note</Field.Label>
      <Field.Description>For the driver, in at most 40 letters.</Field.Description>
      <Field.Control
        as={Textarea}
        value={note()}
        onInput={(event) => setNote(event.currentTarget.value)}
      />
      <Field.Error>That is {note().length - 40} too many.</Field.Error>
    </Field.Root>
  );
};
```

## The label beside the control

The parts can stand in any order and in any element:

```tsx live height=170
import { Field } from '@brishstack/ui/field';

export default () => (
  <Field.Root class="grid max-w-md grid-cols-[8rem_1fr] items-center gap-x-4">
    <Field.Label hint="optional">Company</Field.Label>
    <Field.Control name="company" />
    <Field.Description class="col-start-2">It goes on the bill.</Field.Description>
  </Field.Root>
);
```

## Required, disabled and wrong

These go on `Root`, and reach every part:

```tsx live height=310
import { Field } from '@brishstack/ui/field';

export default () => (
  <div class="grid w-full max-w-xs gap-5">
    <Field.Root required>
      <Field.Label>Name</Field.Label>
      <Field.Control name="name" />
    </Field.Root>
    <Field.Root disabled>
      <Field.Label>Plan</Field.Label>
      <Field.Control value="Free" />
    </Field.Root>
    <Field.Root invalid>
      <Field.Label>Phone</Field.Label>
      <Field.Control type="tel" value="12" />
      <Field.Error>A number has at least 6 digits.</Field.Error>
    </Field.Root>
  </div>
);
```

## Make it look different

```tsx live height=170
import { Field } from '@brishstack/ui/field';

export default () => (
  <Field.Root class="max-w-xs">
    <Field.Label class="text-xs tracking-wide text-quiet uppercase">
      Coupon
    </Field.Label>
    <Field.Control class="rounded-none border-0 border-b-2 border-primary" />
  </Field.Root>
);
```

## Good to know

- The parts find each other: the label names the control, and the description and error are read with it.
- Do you need the `id` of the control, to find it? Give `controlId` to `Root`, and the label follows.
- `Error` is there only while `invalid` is set.
- `Control` is an [Input](input.md). `as` takes any control that passes its props on.
- When you do not need another order, [FormField](form-field.md) is shorter.

<!-- Written by `npm run guides`. Change `scripts/words.mjs`, or the comments in the source. -->

## Parts

| Part | What it is |
| --- | --- |
| `Field.Root` | Ties the label, the control and the texts to each other. |
| `Field.Label` | The name of the control. |
| `Field.Control` | The control itself: `as={Input}`, `as={Textarea}` and others. |
| `Field.Description` | Help that is always there. |
| `Field.Error` | What is wrong. It shows while `invalid` is set. |

## Props

### Field.Root

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `invalid` | `boolean` |  | The value failed your check: the error shows and the control says so. |
| `disabled` | `boolean` | `false` | Cannot be used, and is not sent with a form. |
| `required` | `boolean` | `false` | The form is not sent while it is empty. |
| `controlId` | `string` |  | The id of the control, when you need to know it. The label follows. |

### Field.Label

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `hint` | text or elements |  | A quiet word after the name, such as `optional`. |

Every part also takes `class`, and what the element it draws takes, such as `id` and `onClick`.

## Change its look

### Values to change

Its look comes from these. Set one in [your theme](theming.md#change-a-value) for all components, or on this one with a class such as `[--color-danger-text:teal]`.

| Value | What it is here |
| --- | --- |
| `--color-danger-text` | red text |
| `--color-quiet` | quiet text |

### Your own copy

When classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](https://github.com/BrishStack/ui/blob/main/src/libraries/brishstack/field/index.tsx).

```sh
npx bsui add field
```
