# RadioGroup

A few choices, all in view, of which people pick one.

```tsx live
import { RadioGroup } from '@brishstack/ui/radio-group';

export default () => (
  <RadioGroup.Root
    aria-label="Delivery"
    defaultValue="home"
    name="delivery"
    class="max-w-xs"
  >
    <RadioGroup.Item value="home" description="2 to 3 days">
      Home delivery
    </RadioGroup.Item>
    <RadioGroup.Item value="shop" description="Ready today">
      Pick up
    </RadioGroup.Item>
  </RadioGroup.Root>
);
```

## Good to know

- Name the group with `aria-label` or `aria-labelledby`.
- `plain` on an item leaves out its border, for a long list of short choices.
- For more than about seven choices, use a [Select](select.md).
- To hold the choice yourself, give `value` and `onValueChange`. Otherwise `defaultValue` says where it starts.
