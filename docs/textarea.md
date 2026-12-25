# Textarea

A field for several lines of text, such as a note.

```tsx live
import { Textarea } from '@brishstack/ui/textarea';

export default () => (
  <Textarea
    aria-label="Note"
    placeholder="Anything the driver should know?"
    rows={4}
    class="max-w-sm"
  />
);
```

## Good to know

- It grows with its text in browsers that can do that. `class="resize-none"` stops people from resizing it.
