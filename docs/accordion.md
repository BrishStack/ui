# Accordion

Questions with answers that open under them, such as those that people often ask about a delivery.

```tsx live height=250
import { Accordion } from '@brishstack/ui/accordion';

export default () => (
  <Accordion.Root defaultValue="time" collapsible>
    <Accordion.Item value="time">
      <Accordion.Trigger level={2}>How long does delivery take?</Accordion.Trigger>
      <Accordion.Content>
        Two to three days in Dhaka, and up to five elsewhere.
      </Accordion.Content>
    </Accordion.Item>
    <Accordion.Item value="back">
      <Accordion.Trigger level={2}>Can I send tea back?</Accordion.Trigger>
      <Accordion.Content>
        Yes, within 14 days, if the bag is closed.
      </Accordion.Content>
    </Accordion.Item>
    <Accordion.Item value="keep">
      <Accordion.Trigger level={2}>How do I keep it fresh?</Accordion.Trigger>
      <Accordion.Content>In a closed tin, away from light.</Accordion.Content>
    </Accordion.Item>
  </Accordion.Root>
);
```

## Good to know

- `Trigger` brings its own heading, an `h3`. Set `level` to fit the page: `<Accordion.Trigger level={2}>`.
- One answer is open at a time. Without `collapsible`, it stays open until another takes its place.
- `type="multiple"` lets several be open, and values are then lists.
- Everything else is as in [the primitive](https://github.com/BrishStack/primitives/blob/main/docs/accordion.md).
