# FileUpload

```tsx
import { FileUpload } from '@brishstack/ui/file-upload';

<FileUpload.Root
  label="Drop photos here"
  hint="Up to 10 MB each"
  accept="image/*"
  maxSize={10_000_000}
  multiple
  onFiles={(files, rejected) => upload(files, rejected)}
/>
<ul>
  <FileUpload.Item name="teapot.jpg" progress={68} onRemove={cancel} />
  <FileUpload.Item name="teapot.psd" error="Only pictures." />
</ul>
```

| Prop | Values | Default |
| --- | --- | --- |
| `label`, `hint` | what to drop, and what is allowed |  |
| `button` | the words on the button | `Choose files` |
| `accept` | kinds, as an `<input>` takes them | all |
| `maxSize` | the largest file, in bytes |  |

- It does not send files anywhere: `onFiles` hands you the ones that were just added, and you keep the list.
- `rejected` holds `{ file, reason }`, with `type` or `size` as the reason. Check files again on your server: this check is only a help for people.
- With `name`, the files that fit go with a plain form instead, and choosing again replaces them.
- In a [FormField](form-field.md): `<FormField as={FileUpload.Root} label="Photos" />`.
