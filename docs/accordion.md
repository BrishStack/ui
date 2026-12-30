# Accordion

Questions with answers that open under them, such as those that people often ask about a delivery.

```tsx live height=250
import { Accordion } from '@brishstack/ui/accordion';

export default () => (
  <Accordion.Root defaultValue="time" collapsible>
    <Accordion.Item value="time">
      <Accordion.Trigger level={2}>How long does delivery take?</Accordion.Trigger>
      <Accordion.Content>
        Two to three days in Dhaka, and up to five elsewhere.
      </Accordion.Content>
    </Accordion.Item>
    <Accordion.Item value="back">
      <Accordion.Trigger level={2}>Can I send tea back?</Accordion.Trigger>
      <Accordion.Content>
        Yes, within 14 days, if the bag is closed.
      </Accordion.Content>
    </Accordion.Item>
    <Accordion.Item value="keep">
      <Accordion.Trigger level={2}>How do I keep it fresh?</Accordion.Trigger>
      <Accordion.Content>In a closed tin, away from light.</Accordion.Content>
    </Accordion.Item>
  </Accordion.Root>
);
```

## Several open at once

With `type="multiple"`, opening one answer leaves the others as they are. Its values are lists:

```tsx live height=260
import { Accordion } from '@brishstack/ui/accordion';

export default () => (
  <Accordion.Root type="multiple" defaultValue={['size', 'wash']}>
    <Accordion.Item value="size">
      <Accordion.Trigger>Which size is mine?</Accordion.Trigger>
      <Accordion.Content>
        Take your usual one. It fits a little loose.
      </Accordion.Content>
    </Accordion.Item>
    <Accordion.Item value="wash">
      <Accordion.Trigger>How do I wash it?</Accordion.Trigger>
      <Accordion.Content>By hand, in cold water.</Accordion.Content>
    </Accordion.Item>
  </Accordion.Root>
);
```

## Open and close it yourself

Hold the value, and any button can open an answer. `''` means that none is open:

```tsx live height=270
import { signal } from '@brishstack/js';
import { Accordion } from '@brishstack/ui/accordion';
import { Button } from '@brishstack/ui/button';

export default () => {
  const [open, setOpen] = signal('');

  return (
    <div class="grid w-full gap-4">
      <div class="flex gap-2.5">
        <Button size="sm" onClick={() => setOpen('pay')}>
          How do I pay?
        </Button>
        <Button size="sm" variant="ghost" onClick={() => setOpen('')}>
          Close all
        </Button>
      </div>
      <Accordion.Root value={open()} onValueChange={setOpen} collapsible>
        <Accordion.Item value="ship">
          <Accordion.Trigger>Do you ship abroad?</Accordion.Trigger>
          <Accordion.Content>
            To 40 countries, in one to two weeks.
          </Accordion.Content>
        </Accordion.Item>
        <Accordion.Item value="pay">
          <Accordion.Trigger>How do I pay?</Accordion.Trigger>
          <Accordion.Content>By card, or in cash at the door.</Accordion.Content>
        </Accordion.Item>
      </Accordion.Root>
    </div>
  );
};
```

## Make it look different

Classes go on any part. Here each item is a box of its own:

```tsx live height=240
import { Accordion } from '@brishstack/ui/accordion';

const box = 'rounded-panel border border-line bg-surface px-4';

export default () => (
  <Accordion.Root collapsible class="grid gap-2.5 border-0">
    <Accordion.Item value="hours" class={box}>
      <Accordion.Trigger>When are you open?</Accordion.Trigger>
      <Accordion.Content>Every day from 9 to 18.</Accordion.Content>
    </Accordion.Item>
    <Accordion.Item value="park" class={box}>
      <Accordion.Trigger>Can I park there?</Accordion.Trigger>
      <Accordion.Content>Yes, behind the shop.</Accordion.Content>
    </Accordion.Item>
  </Accordion.Root>
);
```

## Good to know

- `Trigger` brings its own heading, an `h3`. Set `level` to fit the page: `<Accordion.Trigger level={2}>`.
- One answer is open at a time. Without `collapsible`, it stays open until another takes its place.
- `type="multiple"` lets several be open, and values are then lists.

<!-- Written by `npm run guides`. Change `scripts/words.mjs`, or the comments in the source. -->

## Parts

| Part | What it is |
| --- | --- |
| `Accordion.Root` | Holds all the others, and the state. |
| `Accordion.Item` | One question with its answer. |
| `Accordion.Trigger` | The heading that opens the answer. |
| `Accordion.Content` | The answer. |

## Props

### Accordion.Root

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `type` | `'multiple'`, `'single'` | `'single'` | Whether one item can be open, or several. |
| `defaultValue` | `string \| string[]` |  | The item that is open at the start, or a list of them when `type` is `multiple`. |
| `onValueChange` | `(value: never) => void` |  | Runs with the new value. |
| `collapsible` | `boolean` | `false` | For `single`: the open item can be closed, so that none is open. |
| `disabled` | `boolean` | `false` | No item can be opened or closed. |
| `value` | `string \| string[]` |  | The open item, or a list of them, when you hold it yourself. Use it with `onValueChange`. |

### Accordion.Item

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `value` | `string` | needed | Its name: any text that no other item has. |
| `disabled` | `boolean` | `false` | It cannot be opened or closed. |

### Accordion.Trigger

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `level` | `1 \| 2 \| 3 \| 4 \| 5 \| 6` | `3` | The level of its heading, 1 to 6, to fit the page around it. |

Every part also takes `class`, and what the element it draws takes, such as `id` and `onClick`.

## Keys

| Key | Does |
| --- | --- |
| Up, Down | previous or next header |
| Home, End | first or last header |
| Enter, Space | shows or hides |

## Change its look

### Values to change

Its look comes from these. Set one in [your theme](theming.md#change-a-value) for all components, or on this one with a class such as `[--radius-panel:0px]`.

| Value | What it is here |
| --- | --- |
| `--color-ink` | text |
| `--color-line` | thin lines |
| `--color-quiet` | quiet text |
| `--color-ring` | the ring of the focus |
| `--color-surface` | its background |
| `--radius-panel` | the corners of a panel |

### States

Put one of these before a class, and the class counts only then.

| Before a class | Counts while |
| --- | --- |
| `data-[state=closed]:` | it closes |
| `data-[state=open]:` | it is open |

### Your own copy

When classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](https://github.com/BrishStack/ui/blob/main/src/libraries/brishstack/accordion/index.tsx).

```sh
npx bsui add accordion
```
