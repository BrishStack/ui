# Carousel

```tsx
import { Carousel } from '@brishstack/ui/carousel';

<Carousel.Root aria-label="Teas">
  <Carousel.Slide><img src="/assam.jpg" alt="Assam" /></Carousel.Slide>
  <Carousel.Slide><img src="/uji.jpg" alt="Uji" /></Carousel.Slide>
</Carousel.Root>
```

- People swipe, or use the arrows. It never moves on its own.
- `peek={false}` gives the current slide the whole width.
- `loop` joins the ends for the arrows.
- Many people never go past the first slide, so put what matters there.
- In another language: `labels={{ previous: 'আগের', next: 'পরের', slides: '…' }}`.
