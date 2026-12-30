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

## Hold the choice yourself

```tsx live height=190
import { signal } from '@brishstack/js';
import { Button } from '@brishstack/ui/button';
import { MultiSelect } from '@brishstack/ui/multi-select';

const skills = [
  { value: 'cook', label: 'Cooking' },
  { value: 'drive', label: 'Driving' },
  { value: 'paint', label: 'Painting' },
  { value: 'swim', label: 'Swimming' },
];

export default () => {
  const [chosen, setChosen] = signal(['cook', 'swim']);

  return (
    <div class="grid w-full max-w-sm gap-3">
      <MultiSelect
        aria-label="Skills"
        options={skills}
        value={chosen()}
        onValueChange={setChosen}
        placeholder="None"
      />
      <div class="flex gap-2.5">
        <Button
          size="sm"
          onClick={() => setChosen(skills.map((skill) => skill.value))}
        >
          All
        </Button>
        <Button size="sm" variant="ghost" onClick={() => setChosen([])}>
          None
        </Button>
      </div>
    </div>
  );
};
```

## Make it look different

```tsx live
import { MultiSelect } from '@brishstack/ui/multi-select';

export default () => (
  <MultiSelect
    aria-label="Colours"
    class="max-w-xs border-transparent bg-soft [--radius-control:0px]"
    options={[
      { value: 'red', label: 'Red' },
      { value: 'blue', label: 'Blue' },
    ]}
    defaultValue={['red']}
  />
);
```

## Good to know

- `options` is a list, because the tags need the words of what is chosen while the panel is closed.
- With a `name`, a form gets one entry for each value: read them with `formData.getAll(name)`.
- Alone, name it with `aria-label`.
- In another language: `` labels={{ remove: (label) => `Remove ${label}` }} ``.

<!-- Written by `npm run guides`. Change `scripts/words.mjs`, or the comments in the source. -->

## Props

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `name` | `string` |  | For a form: one entry for each chosen value. |
| `options` | `MultiSelectOption[]` | needed | What there is to choose: a list of `{ value, label, disabled? }`. |
| `value` | `string[]` |  | The value, when you hold it yourself. Use it with `onValueChange`. |
| `defaultValue` | `string[]` |  | The value at the start. It looks after itself from there. |
| `onValueChange` | `(value: string[]) => void` |  | Runs with the new value. |
| `placeholder` | `string` |  | What it says while nothing is chosen. |
| `required` | `boolean` |  | A form is not submitted while nothing is chosen. |
| `labels` | `{ remove }` |  | The words that it says itself, for another language. |

It also takes `class`, and what the element it draws takes, such as `id` and `onClick`.

## Keys

| Key | Does |
| --- | --- |
| Enter, Space, Down | opens the list |
| Up, Down, Home, End | moves in the list |
| Enter, Space in the list | chooses, or takes the choice back |
| a letter in the list | jumps to an option that starts with it |
| Escape | closes the list |
| Enter, Space on the cross of a tag | takes it away |

## Change its look

### Values to change

Its look comes from these. Set one in [your theme](theming.md#change-a-value) for all components, or on this one with a class such as `[--radius-control:0px]`.

| Value | What it is here |
| --- | --- |
| `--color-danger` | red, for errors |
| `--color-edge` | the border of a control |
| `--color-ink` | text |
| `--color-line` | thin lines |
| `--color-quiet` | quiet text |
| `--color-ring` | the ring of the focus |
| `--color-soft` | quiet backgrounds, and what is under the pointer |
| `--color-surface` | its background |
| `--radius-control` | its round corners |
| `--radius-corner` | its one corner with a point |
| `--radius-panel` | the corners of a panel |
| `--ui-control` | the height of a control |

### States

Put one of these before a class, and the class counts only then.

| Before a class | Counts while |
| --- | --- |
| `aria-invalid:` | the value is wrong |
| `data-[state=closed]:` | it closes |
| `data-[state=open]:` | it is open |

### Your own copy

When classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](https://github.com/BrishStack/ui/blob/main/src/libraries/brishstack/multi-select/index.tsx).

```sh
npx bsui add multi-select
```
