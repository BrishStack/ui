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

## Good to know

- Render `Toaster` once, near the root of the application, and early, so that screen readers hear the first toast.
- Create the toaster in a file of its own, and import it wherever you call `add`.
- More than one toast is a stack, with the newest in front. It spreads out while the pointer or the focus is on it, and the time stops. On a touch screen, a tap does it.
- Do not make a toast the only way to something: it leaves. For a problem that must be solved, use an [Alert](alert.md).
- `createToaster({ duration, max })` changes the time for all, and how many show at once (5).
- `Toaster` takes `placement`: `top` or `bottom`, also with `-start` or `-end`. Default `bottom-end`.
- To change the look: `<Toaster toaster={toaster}>{(toast) => <Toast toast={toast} class="bg-soft" />}</Toaster>`.
- In another language: `<Toaster label="…" labels={{ close: '…' }}>`.
