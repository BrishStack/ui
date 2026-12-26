# TagsInput

A field for several short words that people make up themselves, each shown as a tag.

```tsx live
import { FormField } from '@brishstack/ui/form-field';
import { TagsInput } from '@brishstack/ui/tags-input';

export default () => (
  <FormField
    as={TagsInput}
    label="Kinds"
    name="kinds"
    defaultValue={['Assam']}
    max={5}
    class="max-w-sm"
  />
);
```

## Good to know

- To hold the tags yourself, give `value` and `onValueChange`. Otherwise `defaultValue` says where it starts.
- Enter or a comma adds a tag; Backspace in the empty field removes the last one.
- Pasted text is split at its commas, and a tag is not added twice.
- What finds no room at `max` stays in the field, so nothing people typed or pasted is lost.
- With `name`, a form gets one entry for each tag.
- In another language: `` labels={{ remove: (tag) => `${tag} মুছুন` }} ``.
- To choose from a fixed list, use a [MultiSelect](multi-select.md).
- With `name` and `required`, a form is not sent while it is empty.
