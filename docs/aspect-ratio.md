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

## Good to know

- The place is kept while the picture loads, so the page does not jump.
- Put an `<img>`, `<video>` or `<iframe>` right inside, and it fills the box: `<AspectRatio ratio={16 / 9}><img src="/tea.jpg" alt="Tea garden in Sylhet" /></AspectRatio>`. A picture or video is cropped where it does not fit.
- Anything else stands in the middle, such as an icon while there is no picture.
