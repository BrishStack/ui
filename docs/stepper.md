# Stepper

How far people are in something with a fixed number of steps, such as an order.

```tsx live height=272
import { signal } from '@brishstack/js';
import { Button } from '@brishstack/ui/button';
import { Stepper } from '@brishstack/ui/stepper';

const steps = [{ title: 'Basket' }, { title: 'Delivery' }, { title: 'Payment' }];

export default () => {
  const [step, setStep] = signal(2);

  return (
    <div class="grid w-full gap-6">
      <Stepper aria-label="Order" current={step()} steps={steps} />
      <div class="flex flex-wrap justify-end gap-2.5">
        <Button disabled={step() === 1} onClick={() => setStep(step() - 1)}>
          Back
        </Button>
        <Button
          variant="primary"
          disabled={step() > steps.length}
          onClick={() => setStep(step() + 1)}
        >
          Next
        </Button>
      </div>
    </div>
  );
};
```

## Good to know

- It shows where people are; it does not move them. Put your own Back and Next buttons under it.
- A step also takes a `description`: `{ title: 'Basket', description: '3 items' }`.
- When everything is done, set `current` to one more than the number of steps.
- In another language: `labels={{ done: 'হয়ে গেছে' }}`.
