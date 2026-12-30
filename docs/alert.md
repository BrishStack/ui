# Alert

A message that stays on the page until its cause is gone, such as a payment that failed.

```tsx live height=240
import { Alert } from '@brishstack/ui/alert';

export default () => (
  <>
    <Alert.Root variant="danger">
      <Alert.Title>Payment failed</Alert.Title>
      <Alert.Description>
        Your card was not charged. Try another card.
      </Alert.Description>
    </Alert.Root>
    <Alert.Root>
      <Alert.Title>We are closed on Friday</Alert.Title>
      <Alert.Description>Orders from Thursday leave on Saturday.</Alert.Description>
    </Alert.Root>
  </>
);
```

## The four kinds

`variant` sets the colours and the icon together:

```tsx live height=330
import { Alert } from '@brishstack/ui/alert';

export default () => (
  <div class="grid w-full gap-2.5">
    <Alert.Root variant="info">
      <Alert.Title>A new version is ready</Alert.Title>
    </Alert.Root>
    <Alert.Root variant="success">
      <Alert.Title>Your address is saved</Alert.Title>
    </Alert.Root>
    <Alert.Root variant="warning">
      <Alert.Title>Only two left in stock</Alert.Title>
    </Alert.Root>
    <Alert.Root variant="danger">
      <Alert.Title>We could not reach the bank</Alert.Title>
    </Alert.Root>
  </div>
);
```

## With a button, and a way to close it

An alert stays until you take it away. Hold that in a signal:

```tsx live height=220
import { Show, signal } from '@brishstack/js';
import { Alert } from '@brishstack/ui/alert';
import { Button } from '@brishstack/ui/button';

export default () => {
  const [shown, setShown] = signal(true);

  return (
    <Show
      when={shown()}
      fallback={<Button onClick={() => setShown(true)}>Show it again</Button>}
    >
      <Alert.Root variant="warning">
        <Alert.Title>Your trial ends on Friday</Alert.Title>
        <Alert.Description>
          Choose a plan to keep your projects.
          <div class="mt-3 flex gap-2.5">
            <Button size="sm" variant="primary">
              See the plans
            </Button>
            <Button size="sm" variant="ghost" onClick={() => setShown(false)}>
              Not now
            </Button>
          </div>
        </Alert.Description>
      </Alert.Root>
    </Show>
  );
};
```

## Make it look different

Give it your own `icon`, or `null` for none, and classes for the rest:

```tsx live height=230
import { GiftIcon } from '@brishstack/icons/jsx';
import { Alert } from '@brishstack/ui/alert';

export default () => (
  <div class="grid w-full gap-2.5">
    <Alert.Root icon={<GiftIcon class="size-5" />} class="border-0 bg-soft">
      <Alert.Title>A gift with your next order</Alert.Title>
    </Alert.Root>
    <Alert.Root icon={null} class="rounded-none border-0 border-s-4 border-primary">
      <Alert.Title>No icon, one thick line</Alert.Title>
    </Alert.Root>
  </div>
);
```

## Good to know

- Added to an open page, a `danger` alert is read out at once and the others when it is quiet. For an alert that is there from the start, set `role="none"`.
- Say what happened and what to do next.

<!-- Written by `npm run guides`. Change `scripts/words.mjs`, or the comments in the source. -->

## Parts

| Part | What it is |
| --- | --- |
| `Alert.Root` | The box, with its icon and colours. |
| `Alert.Title` | The heading. |
| `Alert.Description` | One or two sentences under the title. |

## Props

### Alert.Root

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `variant` | `'danger'`, `'info'`, `'success'`, `'warning'` | `'info'` | What it is about. It sets the colours and the icon. |
| `icon` | text or elements |  | Instead of the icon that comes with the variant. `null` for none. |

Every part also takes `class`, and what the element it draws takes, such as `id` and `onClick`.

## Change its look

### Values to change

Its look comes from these. Set one in [your theme](theming.md#change-a-value) for all components, or on this one with a class such as `[--radius-control:0px]`.

| Value | What it is here |
| --- | --- |
| `--color-danger-soft` | light red backgrounds |
| `--color-danger-text` | red text |
| `--color-info-soft` | light blue backgrounds |
| `--color-info-text` | blue text |
| `--color-success-soft` | light green backgrounds |
| `--color-success-text` | green text |
| `--color-warning-soft` | light orange backgrounds |
| `--color-warning-text` | orange text |
| `--radius-control` | its round corners |

### Your own copy

When classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](https://github.com/BrishStack/ui/blob/main/src/libraries/brishstack/alert/index.tsx).

```sh
npx bsui add alert
```
