# Combobox

A text field that finds one option of many while people type. For a short list, a [Select](select.md) is enough.

```tsx live
import { Combobox } from '@brishstack/ui/combobox';

export default () => (
  <Combobox.Root>
    <Combobox.Input
      aria-label="Tea"
      placeholder="Type to find one"
      class="max-w-xs"
    />
    <Combobox.Content empty="No such tea">
      <Combobox.Item value="assam">Assam</Combobox.Item>
      <Combobox.Item value="darjeeling">Darjeeling</Combobox.Item>
      <Combobox.Item value="cedar">Cedar smoked</Combobox.Item>
      <Combobox.Item value="mint">Mint</Combobox.Item>
    </Combobox.Content>
  </Combobox.Root>
);
```

## With a label, in a form

```tsx live height=220
import { For } from '@brishstack/js';
import { Combobox } from '@brishstack/ui/combobox';
import { FormField } from '@brishstack/ui/form-field';

const cities = ['Berlin', 'Dhaka', 'Lagos', 'Lima', 'Lisbon', 'Osaka'];

export default () => (
  <Combobox.Root name="city" required>
    <FormField
      as={Combobox.Input}
      label="City"
      description="Where should we deliver?"
      class="max-w-xs"
    />
    <Combobox.Content empty="No such city">
      <For each={cities}>
        {(city) => <Combobox.Item value={city.toLowerCase()}>{city}</Combobox.Item>}
      </For>
    </Combobox.Content>
  </Combobox.Root>
);
```

## Hold the choice yourself

```tsx live
import { signal } from '@brishstack/js';
import { Combobox } from '@brishstack/ui/combobox';
import { Text } from '@brishstack/ui/text';

export default () => {
  const [tool, setTool] = signal('');

  return (
    <div class="grid w-full max-w-xs gap-3">
      <Combobox.Root value={tool()} onValueChange={setTool}>
        <Combobox.Input aria-label="Tool" placeholder="Hammer, saw…" />
        <Combobox.Content empty="We do not have that">
          <Combobox.Item value="hammer">Hammer</Combobox.Item>
          <Combobox.Item value="saw">Saw</Combobox.Item>
          <Combobox.Item value="drill">Drill</Combobox.Item>
        </Combobox.Content>
      </Combobox.Root>
      <Text role="status" size="sm" tone="quiet">
        Chosen: {tool() || 'nothing yet'}
      </Text>
    </div>
  );
};
```

## Items with more than words

`textValue` is what is searched, and what the field says afterwards:

```tsx live
import { For } from '@brishstack/js';
import { Avatar } from '@brishstack/ui/avatar';
import { Combobox } from '@brishstack/ui/combobox';

const people = [
  { name: 'Ana Silva', team: 'Design' },
  { name: 'Ben Okafor', team: 'Sales' },
];

export default () => (
  <Combobox.Root>
    <Combobox.Input
      aria-label="Person"
      placeholder="Find a person"
      class="max-w-xs"
    />
    <Combobox.Content empty="Nobody has that name">
      <For each={people}>
        {(person) => (
          <Combobox.Item value={person.name} textValue={person.name}>
            <span class="flex items-center gap-2.5">
              <Avatar size="sm">{person.name[0]}</Avatar>
              {person.name}
              <span class="text-quiet">{person.team}</span>
            </span>
          </Combobox.Item>
        )}
      </For>
    </Combobox.Content>
  </Combobox.Root>
);
```

## Make it look different

```tsx live
import { Combobox } from '@brishstack/ui/combobox';

export default () => (
  <Combobox.Root>
    <Combobox.Input
      aria-label="Colour"
      placeholder="Colour"
      class="max-w-52 [--radius-control:0px]"
    />
    <Combobox.Content class="rounded-none shadow-none">
      <Combobox.Item value="red" class="rounded-none">
        Red
      </Combobox.Item>
      <Combobox.Item value="green" class="rounded-none">
        Green
      </Combobox.Item>
    </Combobox.Content>
  </Combobox.Root>
);
```

## Good to know

- To hold the choice yourself, give `value` and `onValueChange`. Otherwise `defaultValue` says where it starts.
- The items filter themselves, and what was typed is marked in them.
- `filter={(text, query) => …}` on `Root` compares your own way. With `filter={false}` all items stay: load them yourself from `onInputValueChange`. Then also give `defaultInputValue`, the text of a value whose item is not loaded.
- An item with more than text needs `textValue`: what to search in, and what the field says once it is chosen.
- Editing the text after choosing drops the choice: the value is `''` until another is chosen. `required` with a `name` stops a form without one.
- With a label and an error: `<Combobox.Root><FormField as={Combobox.Input} label="Tea" /><Combobox.Content>…</Combobox.Content></Combobox.Root>`.

<!-- Written by `npm run guides`. Change `scripts/words.mjs`, or the comments in the source. -->

## Parts

| Part | What it is |
| --- | --- |
| `Combobox.Root` | Holds all the others, and the state. |
| `Combobox.Input` | The field where people type. |
| `Combobox.Content` | The list that opens under the field. |
| `Combobox.Item` | One option. |

## Props

### Combobox.Root

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `value` | `string` |  | The value, when you hold it yourself. Use it with `onValueChange`. |
| `inputValue` | `string` |  | The text in the field, when you hold it yourself. Use it with `onInputValueChange`. |
| `open` | `boolean` |  | Whether it is open, when you hold that yourself. Use it with `onOpenChange`. |
| `disabled` | `boolean` | `false` | Cannot be used, and is not sent with a form. |
| `required` | `boolean` |  | A form is not submitted while nothing is chosen. |
| `name` | `string` |  | Its name in a form. Give one, and it is sent. |
| `defaultValue` | `string` |  | The value at the start. It looks after itself from there. |
| `onValueChange` | `(value: string) => void` |  | Runs with the new value. |
| `defaultInputValue` | `string` | `''` | The text in the field at the start. |
| `onInputValueChange` | `(text: string) => void` |  | The text as it is typed: filter your items with it. |
| `onOpenChange` | `(open: boolean) => void` |  | Runs with `true` when it opens and `false` when it closes. |
| `placement` | `top`, `right`, `bottom`, `left`, each also with `-start` or `-end` | `'bottom-start'` | Which side it opens on. It goes to the other side when there is no room. |
| `offset` | `number` | `6` | The space between the field and the list, in pixels. |
| `filter` | `false \| Filter` |  | Which items stay while typing. Default: those that contain the text. `false` when you choose them yourself. |

### Combobox.Content

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `empty` | `string` |  | What to say when nothing matches. Default `'Nothing found'`. |

### Combobox.Item

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `value` | `string` | needed | What you get when it is chosen. |
| `disabled` | `boolean` | `false` | It is shown, and cannot be chosen. |
| `textValue` | `string` |  | What to search in, and what the field says once it is chosen, when the children are more than text. |

Every part also takes `class`, and what the element it draws takes, such as `id` and `onClick`.

## Keys

| Key | Does |
| --- | --- |
| Down, Up | opens and moves the highlight |
| Enter | chooses the highlighted item |
| Escape | closes; again, clears |
| Tab | closes and moves on |

## Change its look

### Values to change

Its look comes from these. Set one in [your theme](theming.md#change-a-value) for all components, or on this one with a class such as `[--radius-control:0px]`.

| Value | What it is here |
| --- | --- |
| `--color-danger` | red, for errors |
| `--color-edge` | the border of a control |
| `--color-ink` | text |
| `--color-line` | thin lines |
| `--color-primary-text` | text in the main colour |
| `--color-quiet` | quiet text |
| `--color-ring` | the ring of the focus |
| `--color-soft` | quiet backgrounds, and what is under the pointer |
| `--color-surface` | its background |
| `--radius-control` | its round corners |
| `--radius-corner` | its one corner with a point |
| `--radius-panel` | the corners of a panel |
| `--radius-row` | the corners of a row |
| `--ui-control` | the height of a control |

### States

Put one of these before a class, and the class counts only then.

| Before a class | Counts while |
| --- | --- |
| `aria-disabled:` | it cannot be used |
| `aria-invalid:` | the value is wrong |
| `aria-selected:` | it is chosen |
| `data-[state=closed]:` | it closes |
| `data-[state=open]:` | it is open |
| `data-highlighted:` | the arrow keys are on it |

### Your own copy

When classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](https://github.com/BrishStack/ui/blob/main/src/libraries/brishstack/combobox/index.tsx).

```sh
npx bsui add combobox
```
