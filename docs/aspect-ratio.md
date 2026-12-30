# AspectRatio

A box that keeps its shape at every width, so that a picture or video has its place before it loads.

```tsx live height=270
import { ImageIcon } from '@brishstack/icons/jsx';
import { AspectRatio } from '@brishstack/ui/aspect-ratio';

export default () => (
  <AspectRatio ratio={16 / 9} class="max-w-sm">
    <ImageIcon class="size-8 text-quiet" />
  </AspectRatio>
);
```

## Common shapes

`ratio` is the width through the height. `1` is a square, `4 / 3` a photo, `16 / 9` a video and `3 / 4` a portrait:

```tsx live height=220
import { AspectRatio } from '@brishstack/ui/aspect-ratio';

export default () => (
  <div class="grid w-full max-w-md grid-cols-3 items-start gap-3 text-sm">
    <AspectRatio ratio={1}>1</AspectRatio>
    <AspectRatio ratio={4 / 3}>4 / 3</AspectRatio>
    <AspectRatio ratio={3 / 4}>3 / 4</AspectRatio>
  </div>
);
```

## Make it look different

It is as wide as its place: limit that with `max-w-…`. Other classes set its corners and background:

```tsx live height=220
import { AspectRatio } from '@brishstack/ui/aspect-ratio';

export default () => (
  <AspectRatio
    ratio={2}
    class="max-w-xs rounded-none border-2 border-dashed border-edge bg-canvas"
  >
    <span class="text-sm text-quiet">Drop a cover here</span>
  </AspectRatio>
);
```

To show the whole picture and not crop it, put `class="object-contain"` on the `<img>`.

## Good to know

- The place is kept while the picture loads, so the page does not jump.
- Put an `<img>`, `<video>` or `<iframe>` right inside, and it fills the box: `<AspectRatio ratio={16 / 9}><img src="/tea.jpg" alt="Tea garden in Sylhet" /></AspectRatio>`. A picture or video is cropped where it does not fit.
- Anything else stands in the middle, such as an icon while there is no picture.

<!-- Written by `npm run guides`. Change `scripts/words.mjs`, or the comments in the source. -->

## Props

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `ratio` | `number` | `1` | Width through height, such as `16 / 9`. |

It also takes `class`, and what the element it draws takes, such as `id` and `onClick`.

## Change its look

### Values to change

Its look comes from these. Set one in [your theme](theming.md#change-a-value) for all components, or on this one with a class such as `[--radius-panel:0px]`.

| Value | What it is here |
| --- | --- |
| `--color-soft` | quiet backgrounds, and what is under the pointer |
| `--radius-panel` | the corners of a panel |

### Your own copy

When classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](https://github.com/BrishStack/ui/blob/main/src/libraries/brishstack/aspect-ratio/index.tsx).

```sh
npx bsui add aspect-ratio
```
