# NativeSelect

```tsx
import { NativeSelect } from '@brishstack/ui/native-select';

<NativeSelect aria-label="Country" name="country">
  <option value="bd">Bangladesh</option>
  <option value="pt">Portugal</option>
</NativeSelect>
```

- It opens the phone's own picker, which makes it the best choice for long, plain lists. For a list in your own style, use [Select](select.md).
- `class` is for the outside; everything else goes to the `<select>`.
