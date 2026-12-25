# FileUpload

A place to drop files on or to choose them, and a line for each file.

```tsx live height=260
import { For, signal } from '@brishstack/js';
import { FileUpload } from '@brishstack/ui/file-upload';

export default () => {
  const [photos, setPhotos] = signal<{ name: string; error?: string }[]>([
    { name: 'teapot.jpg' },
    { name: 'teapot.psd', error: 'Only pictures.' },
  ]);

  return (
    <div class="grid w-full max-w-md gap-2">
      <FileUpload.Root
        label="Drop photos here"
        hint="Up to 10 MB each"
        accept="image/*"
        maxSize={10_000_000}
        multiple
        onFiles={(files, rejected) =>
          setPhotos([
            ...photos(),
            ...files.map(({ name }) => ({ name })),
            ...rejected.map(({ file, reason }) => ({
              name: file.name,
              error: reason === 'size' ? 'Larger than 10 MB.' : 'Only pictures.',
            })),
          ])
        }
      />
      <ul>
        <For each={photos()}>
          {(photo) => (
            <FileUpload.Item
              {...photo}
              onRemove={() =>
                setPhotos(photos().filter((other) => other !== photo))
              }
            />
          )}
        </For>
      </ul>
    </div>
  );
};
```

## Props

| Prop | Values | Default |
| --- | --- | --- |
| `label`, `hint` | what to drop, and what is allowed |  |
| `button` | the words on the button | `Choose files` |
| `accept` | kinds, as an `<input>` takes them | all |
| `maxSize` | the largest file, in bytes |  |

## Good to know

- It does not send files anywhere: `onFiles` hands you the ones that were just added, and you keep the list.
- `rejected` holds `{ file, reason }`, with `type` or `size` as the reason. Check files again on your server: this check is only a help for people.
- `Item` shows one file. It also takes `progress`, from 0 to 100, and `note`, such as its size.
- With `name`, the files that fit go with a plain form instead, and choosing again replaces them.
- In a [FormField](form-field.md): `<FormField as={FileUpload.Root} label="Photos" />`.
