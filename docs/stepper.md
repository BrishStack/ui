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

## With descriptions, and all done

```tsx live height=200
import { Stepper } from '@brishstack/ui/stepper';

export default () => (
  <Stepper
    aria-label="Move in"
    current={4}
    steps={[
      { title: 'Sign', description: 'On Monday' },
      { title: 'Pay', description: 'On Tuesday' },
      { title: 'Get the keys', description: 'Today' },
    ]}
  />
);
```

## Go back to a step

A `title` can hold a button. Only steps that are done get one:

```tsx live height=200
import { signal } from '@brishstack/js';
import { Link } from '@brishstack/ui/link';
import { Stepper } from '@brishstack/ui/stepper';

const names = ['Photo', 'Text', 'Send'];

export default () => {
  const [step, setStep] = signal(3);

  return (
    <Stepper
      aria-label="New post"
      current={step()}
      steps={names.map((name, index) => ({
        title:
          index + 1 < step() ? (
            <Link as="button" type="button" onClick={() => setStep(index + 1)}>
              {name}
            </Link>
          ) : (
            name
          ),
      }))}
    />
  );
};
```

## Make it look different

```tsx live height=170
import { Stepper } from '@brishstack/ui/stepper';

export default () => (
  <Stepper
    aria-label="Order"
    current={2}
    steps={[{ title: 'Cart' }, { title: 'Pay' }, { title: 'Done' }]}
    class="[--color-on-primary:white] [--color-primary-text:#0f766e] [--color-primary:#0f766e]"
  />
);
```

## Good to know

- It shows where people are; it does not move them. Put your own Back and Next buttons under it.
- A step also takes a `description`: `{ title: 'Basket', description: '3 items' }`.
- When everything is done, set `current` to one more than the number of steps.
- In another language: `labels={{ done: 'হয়ে গেছে' }}`.

<!-- Written by `npm run guides`. Change `scripts/words.mjs`, or the comments in the source. -->

## Props

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `steps` | `StepperStep[]` | needed | The steps: a list of `{ title, description? }`. |
| `current` | `number` | needed | The step you are at, counted from 1. One more than there are steps when all are done. |
| `labels` | `{ done }` |  | The word for a step that is done: `{ done: 'Done' }`. |

It also takes `class`, and what the element it draws takes, such as `id` and `onClick`.

## Change its look

### Values to change

Its look comes from these. Set one in [your theme](theming.md#change-a-value) for all components, or on this one with a class such as `[--radius-control:0px]`.

| Value | What it is here |
| --- | --- |
| `--color-edge` | the border of a control |
| `--color-line` | thin lines |
| `--color-on-primary` | text on the main colour |
| `--color-primary` | the main colour |
| `--color-primary-text` | text in the main colour |
| `--color-quiet` | quiet text |
| `--color-soft` | quiet backgrounds, and what is under the pointer |
| `--radius-control` | its round corners |
| `--radius-corner` | its one corner with a point |

### States

Put one of these before a class, and the class counts only then.

| Before a class | Counts while |
| --- | --- |
| `data-[state=done]:` | the step is done |
| `data-[state=now]:` | the step is the one you are at |

### Your own copy

When classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](https://github.com/BrishStack/ui/blob/main/src/libraries/brishstack/stepper/index.tsx).

```sh
npx bsui add stepper
```
