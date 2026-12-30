# Select

A button that opens a list to choose one option from.

```tsx live
import { Select } from '@brishstack/ui/select';

export default () => (
  <Select.Root defaultValue="medium">
    <Select.Trigger aria-label="Roast" class="w-60" />
    <Select.Content>
      <Select.Item value="light">Light</Select.Item>
      <Select.Item value="medium">Medium</Select.Item>
      <Select.Item value="dark" disabled>
        Dark, sold out
      </Select.Item>
    </Select.Content>
  </Select.Root>
);
```

## With a label, in a form

Put the `name` on `Root`, and let [FormField](form-field.md) draw the trigger:

```tsx live height=190
import { FormField } from '@brishstack/ui/form-field';
import { Select } from '@brishstack/ui/select';

export default () => (
  <Select.Root name="language" required>
    <FormField
      as={Select.Trigger}
      label="Language"
      placeholder="Choose one"
      description="For the menus and the letters."
      class="max-w-xs"
    />
    <Select.Content>
      <Select.Item value="en">English</Select.Item>
      <Select.Item value="es">Spanish</Select.Item>
      <Select.Item value="pt">Portuguese</Select.Item>
    </Select.Content>
  </Select.Root>
);
```

## Hold the choice yourself

```tsx live height=170
import { signal } from '@brishstack/js';
import { Button } from '@brishstack/ui/button';
import { Select } from '@brishstack/ui/select';

export default () => {
  const [speed, setSpeed] = signal('normal');

  return (
    <div class="flex flex-wrap items-center gap-4">
      <Select.Root value={speed()} onValueChange={setSpeed}>
        <Select.Trigger aria-label="Speed" class="w-40" />
        <Select.Content>
          <Select.Item value="slow">Slow</Select.Item>
          <Select.Item value="normal">Normal</Select.Item>
          <Select.Item value="fast">Fast</Select.Item>
        </Select.Content>
      </Select.Root>
      <Button size="sm" variant="ghost" onClick={() => setSpeed('normal')}>
        Back to normal
      </Button>
    </div>
  );
};
```

## From your data, with icons

```tsx live
import { BuildingIcon, HomeIcon, MapPinIcon } from '@brishstack/icons/jsx';
import { For } from '@brishstack/js';
import { Select } from '@brishstack/ui/select';

const places = [
  { value: 'home', name: 'Home', Icon: HomeIcon },
  { value: 'work', name: 'Work', Icon: BuildingIcon },
];

export default () => (
  <Select.Root defaultValue="home">
    <Select.Trigger aria-label="Place" class="w-48">
      <MapPinIcon class="size-4.5" /> <Select.Value class="flex-1" />
    </Select.Trigger>
    <Select.Content>
      <For each={places}>
        {(place) => (
          <Select.Item value={place.value}>
            <span class="flex items-center gap-2.5">
              <place.Icon class="size-4.5" /> {place.name}
            </span>
          </Select.Item>
        )}
      </For>
    </Select.Content>
  </Select.Root>
);
```

## Make it look different

```tsx live
import { Select } from '@brishstack/ui/select';

export default () => (
  <Select.Root defaultValue="a">
    <Select.Trigger
      aria-label="Row"
      class="w-40 rounded-full border-transparent bg-soft px-4"
    />
    <Select.Content class="rounded-none">
      <Select.Item value="a" class="rounded-none py-2.5">
        Row A
      </Select.Item>
      <Select.Item value="b" class="rounded-none py-2.5">
        Row B
      </Select.Item>
    </Select.Content>
  </Select.Root>
);
```

## Good to know

- `Trigger` needs a name: a label, or `aria-label`. It shows the chosen option's text, or `placeholder`. Give it children to show something else, with `Select.Value` for the text.
- To hold the choice yourself, give `value` and `onValueChange`. Otherwise `defaultValue` says where it starts.
- The button fills its container. Set a width with a class: `<Select.Trigger class="w-60">`.
- The list opens above when there is no room below, and its pointed corner follows.
- To find one of many by typing, use a [Combobox](combobox.md). For a long, plain list on a phone, use a [NativeSelect](native-select.md).

<!-- Written by `npm run guides`. Change `scripts/words.mjs`, or the comments in the source. -->

## Parts

| Part | What it is |
| --- | --- |
| `Select.Root` | Holds all the others, and the state. |
| `Select.Trigger` | The button that shows the choice and opens the list. |
| `Select.Value` | The text of the choice, for a trigger with children of your own. |
| `Select.Content` | The list. |
| `Select.Item` | One option. |

## Props

### Select.Root

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `value` | `string` |  | The value, when you hold it yourself. Use it with `onValueChange`. |
| `open` | `boolean` |  | Whether it is open, when you hold that yourself. Use it with `onOpenChange`. |
| `disabled` | `boolean` | `false` | Cannot be used, and is not sent with a form. |
| `required` | `boolean` | `false` | The form is not sent while it is empty. |
| `name` | `string` |  | Its name in a form. Give one, and it is sent. |
| `defaultValue` | `string` |  | The value at the start. It looks after itself from there. |
| `onValueChange` | `(value: string) => void` |  | Runs with the new value. |
| `defaultOpen` | `boolean` | `false` | Whether it is open at the start. |
| `onOpenChange` | `(open: boolean) => void` |  | Runs with `true` when it opens and `false` when it closes. |
| `placement` | `top`, `right`, `bottom`, `left`, each also with `-start` or `-end` | `'bottom-start'` | Which side it opens on. It goes to the other side when there is no room. |
| `offset` | `number` | `6` | The space between the button and the list, in pixels. |

### Select.Trigger

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `placeholder` | `string` |  | What it says while nothing is chosen. |

### Select.Value

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `placeholder` | `string` |  | What it says while nothing is chosen. |

### Select.Item

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `value` | `string` | needed | What you get, and what a form sends, when it is chosen. |
| `disabled` | `boolean` | `false` | It is shown, and cannot be chosen. |

Every part also takes `class`, and what the element it draws takes, such as `id` and `onClick`.

## Keys

| Key | Does |
| --- | --- |
| Enter, Space, Up, Down on the trigger | opens on the chosen option |
| a letter on the trigger | chooses without opening |
| Up, Down, Home, End | moves |
| Enter, Space | chooses |
| a letter | jumps to an option |
| Escape, Tab | closes |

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
| `data-[state=checked]:` | it is chosen |
| `data-[state=open]:` | it is open |
| `data-placeholder:` | nothing is chosen yet |

### Your own copy

When classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](https://github.com/BrishStack/ui/blob/main/src/libraries/brishstack/select/index.tsx).

```sh
npx bsui add select
```
