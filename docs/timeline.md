# Timeline

```tsx
import { Timeline } from '@brishstack/ui/timeline';

<Timeline.Root>
  <Timeline.Item title="Order placed" time="Monday, 18:02" />
  <Timeline.Item title="On its way" time="Today, 11:45" current>The driver is in Mirpur.</Timeline.Item>
</Timeline.Root>
```

- `current` marks where things stand now.
- For a machine-readable time, pass an element: `time={<time datetime="2026-12-24T11:45">Today, 11:45</time>}`.
- For steps that people still have to take, use a [Stepper](stepper.md).
