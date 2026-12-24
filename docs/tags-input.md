# TagsInput

```tsx
import { TagsInput } from '@brishstack/ui/tags-input';

<TagsInput aria-label="Kinds" defaultValue={['Assam']} max={5} onValueChange={setKinds} />
```

- Enter or a comma adds a tag; Backspace in the empty field removes the last one.
- Pasted text is split at its commas, and a tag is not added twice.
- With `name`, a form gets one entry for each tag.
- In another language: `labels={{ remove: (tag) => `${tag} মুছুন` }}`.
- To choose from a fixed list, use a [MultiSelect](multi-select.md).
- With `name` and `required`, a form is not sent while it is empty.
