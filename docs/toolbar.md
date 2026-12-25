# Toolbar

The buttons for one task in a row, with a single stop for the Tab key.

```tsx live
import { BoldIcon, LinkIcon } from '@brishstack/icons/jsx';
import { signal } from '@brishstack/js';
import { Toolbar } from '@brishstack/ui/toolbar';

export default () => {
  const [bold, setBold] = signal(true);

  return (
    <Toolbar.Root aria-label="Text">
      <Toolbar.Button
        aria-label="Bold"
        aria-pressed={String(bold())}
        onClick={() => setBold(!bold())}
      >
        <BoldIcon />
      </Toolbar.Button>
      <Toolbar.Button aria-label="Insert a link">
        <LinkIcon />
      </Toolbar.Button>
      <Toolbar.Separator />
      <Toolbar.Link href="#help">Help</Toolbar.Link>
    </Toolbar.Root>
  );
};
```

## Good to know

- People reach it with one Tab, and move inside it with the arrow keys.
- `aria-pressed` marks what is on. Leave it out for a button that does something once.
- `orientation="vertical"` stands it up.
