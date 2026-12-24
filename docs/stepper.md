# Stepper

```tsx
import { Stepper } from '@brishstack/ui/stepper';

<Stepper
  aria-label="Order"
  current={2}
  steps={[{ title: 'Basket', description: '3 items' }, { title: 'Delivery' }, { title: 'Payment' }]}
/>
```

- It shows where people are; it does not move them. Put your own Back and Next buttons under it.
- When everything is done, set `current` to one more than the number of steps.
- In another language: `labels={{ done: 'হয়ে গেছে' }}`.
