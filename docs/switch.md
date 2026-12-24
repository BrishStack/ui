# Switch

```tsx
import { Switch } from '@brishstack/ui/switch';

<Switch checked={news()} onCheckedChange={setNews}>Order updates</Switch>
```

- A switch works at once. For a choice that is sent with a form, use a [Checkbox](checkbox.md).
- The children are its label, before the switch. Without them, name it with `aria-label`.
