# RadioGroup

```tsx
import { RadioGroup } from '@brishstack/ui/radio-group';

<RadioGroup.Root aria-label="Delivery" defaultValue="home" name="delivery">
  <RadioGroup.Item value="home" description="2 to 3 days">Home delivery</RadioGroup.Item>
  <RadioGroup.Item value="shop" description="Ready today">Pick up</RadioGroup.Item>
</RadioGroup.Root>
```

- Name the group with `aria-label` or `aria-labelledby`.
- `plain` on an item leaves out its border, for a long list of short choices.
- For more than about seven choices, use a [Select](select.md).
