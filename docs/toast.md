# Toast

```tsx
import { createToaster, Toaster } from '@brishstack/ui/toast';

export const toaster = createToaster();

// Once, near the root of the application:
<Toaster toaster={toaster} />;

// Then, from anywhere:
toaster.add({
  title: 'Order sent',
  description: 'It arrives on Tuesday.',
  variant: 'success',
  action: { label: 'Undo', onClick: undo },
});
```

| In `add` | Values | Default |
| --- | --- | --- |
| `title`, `description` | text |  |
| `variant` | `info`, `success`, `warning`, `danger`: an icon; `danger` is read out at once | no icon |
| `action` | `{ label, onClick }`: one button, which also closes the toast |  |
| `duration` | ms, or `Infinity` to stay until closed | `5000` |

- Render `Toaster` early, so that screen readers hear the first toast.
- The time stops while the pointer or the focus is on a toast.
- Do not make a toast the only way to something: it leaves. For a problem that must be solved, use an [Alert](alert.md).
- `createToaster({ duration, max })` changes the time for all, and how many show at once (5).
- `Toaster` takes `placement`: `top` or `bottom`, also with `-start` or `-end`. Default `bottom-end`.
- To change the look: `<Toaster toaster={toaster}>{(toast) => <Toast toast={toast} class="bg-soft" />}</Toaster>`.
- In another language: `<Toaster label="…" labels={{ close: '…' }}>`.
