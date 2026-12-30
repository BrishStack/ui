# Timeline

What happened to something, in order, such as the way of a parcel.

```tsx live height=220
import { Timeline } from '@brishstack/ui/timeline';

export default () => (
  <Timeline.Root class="max-w-xs">
    <Timeline.Item title="Order placed" time="Monday, 18:02" />
    <Timeline.Item title="Packed" time="Today, 9:10" />
    <Timeline.Item title="On its way" time="Today, 11:45" current>
      The driver is in Mirpur.
    </Timeline.Item>
  </Timeline.Root>
);
```

## From your data

```tsx live height=230
import { For } from '@brishstack/js';
import { Timeline } from '@brishstack/ui/timeline';

const events = [
  { title: 'Asked for', time: '3 May' },
  { title: 'Approved', time: '5 May' },
  { title: 'Paid', time: '9 May' },
];

export default () => (
  <Timeline.Root class="max-w-xs">
    <For each={events}>
      {(event, index) => (
        <Timeline.Item {...event} current={index() === events.length - 1} />
      )}
    </For>
  </Timeline.Root>
);
```

## Make it look different

```tsx live height=210
import { Timeline } from '@brishstack/ui/timeline';

export default () => (
  <Timeline.Root class="max-w-xs [--color-primary:#0f766e]">
    <Timeline.Item title="Planted" time="March" />
    <Timeline.Item title="First flowers" time="June" current class="text-base">
      White ones.
    </Timeline.Item>
  </Timeline.Root>
);
```

## Good to know

- `current` marks where things stand now.
- For a machine-readable time, pass an element: `time={<time datetime="2026-12-24T11:45">Today, 11:45</time>}`.
- For steps that people still have to take, use a [Stepper](stepper.md).

<!-- Written by `npm run guides`. Change `scripts/words.mjs`, or the comments in the source. -->

## Parts

| Part | What it is |
| --- | --- |
| `Timeline.Root` | The list. |
| `Timeline.Item` | One thing that happened. |

## Props

### Timeline.Item

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `title` | text or elements | needed | What happened. |
| `time` | text or elements |  | When it was. |
| `current` | `boolean` |  | Where things stand now. |

Every part also takes `class`, and what the element it draws takes, such as `id` and `onClick`.

## Change its look

### Values to change

Its look comes from these. Set one in [your theme](theming.md#change-a-value) for all components, or on this one with a class such as `[--color-edge:teal]`.

| Value | What it is here |
| --- | --- |
| `--color-edge` | the border of a control |
| `--color-ink` | text |
| `--color-line` | thin lines |
| `--color-primary` | the main colour |
| `--color-quiet` | quiet text |
| `--color-soft` | quiet backgrounds, and what is under the pointer |

### States

Put one of these before a class, and the class counts only then.

| Before a class | Counts while |
| --- | --- |
| `aria-[current=true]:` | it is where things stand now |

### Your own copy

When classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](https://github.com/BrishStack/ui/blob/main/src/libraries/brishstack/timeline/index.tsx).

```sh
npx bsui add timeline
```
