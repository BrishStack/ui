# Toast

A short message at the edge of the screen that goes away by itself, such as that an order was sent.

```tsx live
import { Button } from '@brishstack/ui/button';
import { createToaster, Toaster } from '@brishstack/ui/toast';

const toaster = createToaster();

const send = () =>
  toaster.add({
    title: 'Order sent',
    description: 'It arrives on Tuesday.',
    variant: 'success',
    action: {
      label: 'Undo',
      onClick: () => toaster.add({ title: 'Order taken back' }),
    },
  });

export default () => (
  <>
    <Button onClick={send}>Send the order</Button>
    <Toaster toaster={toaster} />
  </>
);
```

## What `add` takes

| In `add` | Values | Default |
| --- | --- | --- |
| `title`, `description` | text |  |
| `variant` | `info`, `success`, `warning`, `danger`: an icon; `danger` is read out at once | no icon |
| `action` | `{ label, onClick }`: one button, which also closes the toast |  |
| `duration` | ms, or `Infinity` to stay until closed | `5000` |

## The four kinds

```tsx live
import { For } from '@brishstack/js';
import { Button } from '@brishstack/ui/button';
import { Toaster, createToaster } from '@brishstack/ui/toast';

const toaster = createToaster();
const kinds = ['info', 'success', 'warning', 'danger'] as const;

export default () => (
  <>
    <For each={kinds}>
      {(variant) => (
        <Button
          size="sm"
          onClick={() => toaster.add({ title: `This is ${variant}`, variant })}
        >
          {variant}
        </Button>
      )}
    </For>
    <Toaster toaster={toaster} />
  </>
);
```

## One for your whole app

Create it in a file of its own:

```ts src/toaster.ts
import { createToaster } from '@brishstack/ui/toast';

export const toaster = createToaster({ duration: 6000, max: 3 });
```

Show it once, near the root:

```tsx src/app.tsx check=no
import { Toaster } from '@brishstack/ui/toast';
import { toaster } from './toaster.ts';

export const App = () => (
  <>
    <Toaster toaster={toaster} placement="top-end" />
    <main>…</main>
  </>
);
```

Now `toaster.add({ title: 'Saved' })` works in every file, also outside of components.

## Make it look different

```tsx live
import { Button } from '@brishstack/ui/button';
import { Toast, Toaster, createToaster } from '@brishstack/ui/toast';

const toaster = createToaster();

export default () => (
  <>
    <Button onClick={() => toaster.add({ title: 'Dark, and at the top' })}>
      Show it
    </Button>
    <Toaster toaster={toaster} placement="top">
      {(toast) => (
        <Toast toast={toast} class="rounded-none border-0 bg-ink text-canvas" />
      )}
    </Toaster>
  </>
);
```

## Good to know

- Render `Toaster` once, near the root of the application, and early, so that screen readers hear the first toast.
- Create the toaster in a file of its own, and import it wherever you call `add`.
- More than one toast is a stack, with the newest in front. It spreads out while the pointer or the focus is on it, and the time stops. On a touch screen, a tap does it.
- Do not make a toast the only way to something: it leaves. For a problem that must be solved, use an [Alert](alert.md).
- `createToaster({ duration, max })` changes the time for all, and how many show at once (5).
- `Toaster` takes `placement`: `top` or `bottom`, also with `-start` or `-end`. Default `bottom-end`.
- To change the look: `<Toaster toaster={toaster}>{(toast) => <Toast toast={toast} class="bg-soft" />}</Toaster>`.
- In another language: `<Toaster label="…" labels={{ close: '…' }}>`.

<!-- Written by `npm run guides`. Change `scripts/words.mjs`, or the comments in the source. -->

## Parts

| Part | What it is |
| --- | --- |
| `Toast` | One message, to draw it your own way. |
| `Toaster` | The place where the messages show. One is enough for an app. |

## Props

### Toast

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `toast` | `ToastData` | needed | The message, as `Toaster` gives it to you. |
| `labels` | `{ close }` |  | The words that it says itself, for another language. |

### Toaster

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `placement` | `'bottom'`, `'bottom-end'`, `'bottom-start'`, `'top'`, `'top-end'`, `'top-start'` | `'bottom-end'` | The corner or side where messages come. |
| `toaster` | `ToasterApi` | needed | What `createToaster()` gave you. |
| `label` | `string` | `'Notifications'` | The name of the area for screen readers. |
| `labels` | `{ close }` |  | The words that it says itself, for another language. |

Every part also takes `class`, and what the element it draws takes, such as `id` and `onClick`.

## Keys

| Key | Does |
| --- | --- |
| Tab | reaches a toast and its buttons |
| Escape | dismisses the focused toast |

## Change its look

### Values to change

Its look comes from these. Set one in [your theme](theming.md#change-a-value) for all components, or on this one with a class such as `[--radius-panel:0px]`.

| Value | What it is here |
| --- | --- |
| `--color-danger-text` | red text |
| `--color-info-text` | blue text |
| `--color-ink` | text |
| `--color-line` | thin lines |
| `--color-quiet` | quiet text |
| `--color-ring` | the ring of the focus |
| `--color-success-text` | green text |
| `--color-surface` | its background |
| `--color-warning-text` | orange text |
| `--radius-panel` | the corners of a panel |

### Your own copy

When classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](https://github.com/BrishStack/ui/blob/main/src/libraries/brishstack/toast/index.tsx).

```sh
npx bsui add toast
```
