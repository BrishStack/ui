# Carousel

A row of slides to swipe through, such as the photos of a product.

```tsx live height=230
import { Carousel } from '@brishstack/ui/carousel';

export default () => (
  <Carousel.Root aria-label="Teas" class="max-w-md">
    <Carousel.Slide>Assam</Carousel.Slide>
    <Carousel.Slide>Darjeeling</Carousel.Slide>
    <Carousel.Slide>Uji</Carousel.Slide>
  </Carousel.Root>
);
```

## One slide at a time

`peek={false}` hides the edge of the next slide, and `loop` goes from the last to the first:

```tsx live height=230
import { Carousel } from '@brishstack/ui/carousel';

export default () => (
  <Carousel.Root aria-label="Rooms" peek={false} loop class="max-w-md">
    <Carousel.Slide>Kitchen</Carousel.Slide>
    <Carousel.Slide>Garden</Carousel.Slide>
    <Carousel.Slide>Attic</Carousel.Slide>
  </Carousel.Root>
);
```

## Know and set the slide

`index` counts from 0:

```tsx live height=290
import { For, signal } from '@brishstack/js';
import { Button } from '@brishstack/ui/button';
import { Carousel } from '@brishstack/ui/carousel';
import { Text } from '@brishstack/ui/text';

const names = ['Morning', 'Noon', 'Evening'];

export default () => {
  const [index, setIndex] = signal(0);

  return (
    <div class="grid w-full max-w-md gap-3">
      <Carousel.Root aria-label="The day" index={index()} onIndexChange={setIndex}>
        <For each={names}>{(name) => <Carousel.Slide>{name}</Carousel.Slide>}</For>
      </Carousel.Root>
      <div class="flex items-center gap-3">
        <Button size="sm" onClick={() => setIndex(2)}>
          Go to the evening
        </Button>
        <Text size="sm" tone="quiet">
          {index() + 1} of {names.length}
        </Text>
      </div>
    </div>
  );
};
```

## Make it look different

```tsx live height=250
import { Carousel } from '@brishstack/ui/carousel';

export default () => (
  <Carousel.Root aria-label="Colours" class="max-w-md">
    <Carousel.Slide class="rounded-none bg-info-soft text-info-text">
      Blue
    </Carousel.Slide>
    <Carousel.Slide class="rounded-none bg-success-soft text-success-text">
      Green
    </Carousel.Slide>
    <Carousel.Slide class="rounded-none bg-warning-soft text-warning-text">
      Orange
    </Carousel.Slide>
  </Carousel.Root>
);
```

## Good to know

- People swipe, or use the arrows. It never moves on its own.
- An `<img>` or `<video>` right inside a `Slide` fills it: `<Carousel.Slide><img src="/assam.jpg" alt="Assam" /></Carousel.Slide>`.
- `peek={false}` gives the current slide the whole width.
- `loop` joins the ends for the arrows.
- Many people never go past the first slide, so put what matters there.
- In another language: `labels={{ previous: 'আগের', next: 'পরের', slides: '…' }}`.

<!-- Written by `npm run guides`. Change `scripts/words.mjs`, or the comments in the source. -->

## Parts

| Part | What it is |
| --- | --- |
| `Carousel.Root` | The row of slides, with its buttons and dots. |
| `Carousel.Slide` | One slide. |

## Props

### Carousel.Root

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `defaultIndex` | `number` | `0` | The slide it starts at, counted from 0. |
| `onIndexChange` | `(index: number) => void` |  | Runs with the number of the slide. |
| `loop` | `boolean` | `false` | Next from the last slide goes to the first. |
| `locale` | `string` | the browser's | The language of names, digits and order, such as `'de'`. |
| `index` | `number` |  | The slide it is at, when you hold it yourself. Use it with `onIndexChange`. |
| `peek` | `boolean` | `true` | Shows a part of the slides beside the current one. |
| `labels` | `{ previous, next, slides }` |  | The words of its buttons: `{ previous, next, slides }`. |

Every part also takes `class`, and what the element it draws takes, such as `id` and `onClick`.

## Keys

| Key | Does |
| --- | --- |
| Enter, Space on Previous or Next | moves one slide |
| arrows on the focused viewport | scrolls, as the browser does |

## Change its look

### Values to change

Its look comes from these. Set one in [your theme](theming.md#change-a-value) for all components, or on this one with a class such as `[--radius-control:0px]`.

| Value | What it is here |
| --- | --- |
| `--color-edge` | the border of a control |
| `--color-ink` | text |
| `--color-primary` | the main colour |
| `--color-ring` | the ring of the focus |
| `--color-soft` | quiet backgrounds, and what is under the pointer |
| `--radius-control` | its round corners |
| `--radius-corner` | its one corner with a point |
| `--radius-panel` | the corners of a panel |

### Your own copy

When classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](https://github.com/BrishStack/ui/blob/main/src/libraries/brishstack/carousel/index.tsx).

```sh
npx bsui add carousel
```
