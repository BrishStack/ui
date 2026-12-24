# TimeField

```tsx
import { TimeField } from '@brishstack/ui/time-field';

<TimeField aria-label="Opens at" defaultValue={{ hour: 9, minute: 0, second: 0 }} onValueChange={setOpens} />
```

- `hour` is always 0 to 23. People see 12 or 24 hours as their language has it; `hourCycle={12}` or `{24}` decides for them.
- `showSeconds` adds the seconds.
- A form gets `09:00:00`.
- With `name` and `required`, a form is not sent while it is empty.
