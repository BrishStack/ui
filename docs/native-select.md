# NativeSelect

The browser's own list to choose one option from, in the look of the other fields.

```tsx live
import { NativeSelect } from '@brishstack/ui/native-select';

export default () => (
  <NativeSelect aria-label="Country" name="country" class="max-w-xs">
    <option value="bd">Bangladesh</option>
    <option value="jp">Japan</option>
    <option value="pt">Portugal</option>
  </NativeSelect>
);
```

## Good to know

- It opens the phone's own picker, which makes it the best choice for long, plain lists. For a list in your own style, use [Select](select.md).
- `class` is for the outside; everything else goes to the `<select>`.
