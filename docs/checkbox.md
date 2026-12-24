# Checkbox

```tsx
import { Checkbox } from '@brishstack/ui/checkbox';

<Checkbox name="wrap">Gift wrap</Checkbox>
<Checkbox checked={some() ? 'indeterminate' : all()} onCheckedChange={chooseAll}>All items</Checkbox>
```

- The children are its label. Without them, name it with `aria-label`.
- Give it a `name` to take part in a form.
- `class` is for the outside.
