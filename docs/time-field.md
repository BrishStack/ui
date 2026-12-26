# TimeField

A time typed part by part, such as when a shop opens.

```tsx live
import { FormField } from '@brishstack/ui/form-field';
import { TimeField } from '@brishstack/ui/time-field';

export default () => (
  <FormField
    as={TimeField}
    label="Opens at"
    name="opens"
    defaultValue={{ hour: 9, minute: 0, second: 0 }}
    class="max-w-xs"
  />
);
```

## Good to know

- `hour` is always 0 to 23. People see 12 or 24 hours as their language has it; `hourCycle={12}` or `{24}` decides for them.
- To hold the time yourself, give `value` and `onValueChange`. Otherwise `defaultValue` says where it starts.
- `showSeconds` adds the seconds.
- A form gets `09:00:00`.
- On a right-to-left page the parts stand as in the text of that language: 09:30 stays 09:30.
- With `name` and `required`, a form is not sent while it is empty.
