# Splitter

Two panels with a bar between them, to drag when one needs more room.

```tsx live
import { Splitter } from '@brishstack/ui/splitter';

export default () => (
  <Splitter.Root class="h-36" defaultSize={30} min={20} max={80}>
    <Splitter.Panel class="p-3">Folders</Splitter.Panel>
    <Splitter.Handle aria-label="Width of folders" />
    <Splitter.Panel class="p-3">Messages</Splitter.Panel>
  </Splitter.Root>
);
```

## Good to know

- Sizes are the first panel's share, in percent.
- The arrow keys move the bar too.
- A panel whose content does not fit scrolls. Tab then stops at it too, so that the keyboard can scroll it.
- `orientation="vertical"` puts the panels under each other.
- Everything else is as in [the primitive](https://github.com/BrishStack/primitives/blob/main/docs/splitter.md).
