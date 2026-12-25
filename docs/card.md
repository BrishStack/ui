# Card

A box around one subject, such as a product, with its title, words and buttons.

```tsx live height=220
import { Button } from '@brishstack/ui/button';
import { Card } from '@brishstack/ui/card';

export default () => (
  <Card.Root class="w-full max-w-xs">
    <Card.Title as="h2">Darjeeling</Card.Title>
    <Card.Description>
      First flush, 100 g. Light, with a taste of grapes.
    </Card.Description>
    <Card.Footer>
      <Button variant="primary">Add to cart</Button>
    </Card.Footer>
  </Card.Root>
);
```

## Good to know

- `Card.Title` is an `h3`. Choose the level that fits the page: `<Card.Title as="h2">`.
