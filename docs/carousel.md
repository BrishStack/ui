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

## Good to know

- People swipe, or use the arrows. It never moves on its own.
- An `<img>` or `<video>` right inside a `Slide` fills it: `<Carousel.Slide><img src="/assam.jpg" alt="Assam" /></Carousel.Slide>`.
- `peek={false}` gives the current slide the whole width.
- `loop` joins the ends for the arrows.
- Many people never go past the first slide, so put what matters there.
- In another language: `labels={{ previous: 'আগের', next: 'পরের', slides: '…' }}`.
