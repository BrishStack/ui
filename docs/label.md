# Label

The name of a control, which also takes people to it when they press it.

```tsx live
import { Input } from '@brishstack/ui/input';
import { Label } from '@brishstack/ui/label';

export default () => (
  <div class="grid w-full max-w-xs gap-1.5">
    <Label for="phone" hint="optional">
      Phone
    </Label>
    <Input id="phone" type="tel" />
  </div>
);
```

## Good to know

- `hint` is a quiet word after the name.
