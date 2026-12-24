# Accordion

```tsx
import { Accordion } from '@brishstack/ui/accordion';

<Accordion.Root defaultValue="time">
  <Accordion.Item value="time">
    <Accordion.Trigger>How long does delivery take?</Accordion.Trigger>
    <Accordion.Content>Two to three days.</Accordion.Content>
  </Accordion.Item>
</Accordion.Root>
```

- `Trigger` brings its own heading, an `h3`. Set `level` to fit the page: `<Accordion.Trigger level={2}>`.
- One answer is open at a time. `type="multiple"` lets several be open, and values are then lists.
- Everything else is as in [the primitive](https://github.com/BrishStack/primitives/blob/main/docs/accordion.md).
