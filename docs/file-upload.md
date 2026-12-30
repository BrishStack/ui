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

## Show how far it is

Each `Item` takes a `progress` from 0 to 100, a `note` and an `error`:

```tsx live height=250
import { FileUpload } from '@brishstack/ui/file-upload';

export default () => (
  <ul class="grid w-full max-w-md">
    <FileUpload.Item name="holiday.mp4" progress={64} note="64 of 100 MB" />
    <FileUpload.Item name="plan.pdf" note="1.2 MB" onRemove={() => {}} />
    <FileUpload.Item
      name="notes.exe"
      error="This kind is not allowed."
      onRemove={() => {}}
    />
  </ul>
);
```

## Send the files

`onFiles` gives you plain `File` objects. Send them with `fetch`:

```tsx
import { signal } from '@brishstack/js';
import { FileUpload } from '@brishstack/ui/file-upload';

export const Photos = () => {
  const [note, setNote] = signal('');

  const send = async (files: File[]) => {
    const body = new FormData();
    for (const file of files) body.append('photos', file);
    const answer = await fetch('/api/photos', { method: 'POST', body });
    setNote(answer.ok ? 'All sent.' : 'That did not work. Try again.');
  };

  return (
    <>
      <FileUpload.Root
        label="Drop photos here"
        accept="image/*"
        multiple
        onFiles={send}
      />
      <p role="status">{note()}</p>
    </>
  );
};
```

## Make it look different

```tsx live height=220
import { FileUpload } from '@brishstack/ui/file-upload';

export default () => (
  <FileUpload.Root
    label="Your picture"
    hint="PNG or JPG"
    button="Browse"
    class="max-w-xs rounded-none border-2 border-primary bg-canvas"
  />
);
```

## Good to know

- It does not send files anywhere: `onFiles` hands you the ones that were just added, and you keep the list.
- `rejected` holds `{ file, reason }`, with `type` or `size` as the reason. Check files again on your server: this check is only a help for people.
- `Item` shows one file. It also takes `progress`, from 0 to 100, and `note`, such as its size.
- With `name`, the files that fit go with a plain form instead, and choosing again replaces them.
- In a [FormField](form-field.md): `<FormField as={FileUpload.Root} label="Photos" />`.

<!-- Written by `npm run guides`. Change `scripts/words.mjs`, or the comments in the source. -->

## Parts

| Part | What it is |
| --- | --- |
| `FileUpload.Root` | The place to drop files, with its button. |
| `FileUpload.Item` | One chosen file. |

## Props

### FileUpload.Root

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `label` | text or elements |  | What to drop here: `Drop photos here`. |
| `hint` | text or elements |  | What is allowed: `Up to 10 MB each`. |
| `button` | text or elements |  | The words on the button. Default: `Choose files`. |
| `maxSize` | `number` |  | The largest file, in bytes. |
| `onFiles` | `(files: File[], rejected: RejectedFile[]) => void` |  | Runs with the files that were just chosen or dropped, and with those that `accept` or `maxSize` rule out. |

### FileUpload.Item

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `name` | `string` | needed | The name of the file. |
| `note` | text or elements |  | Its size or another short note. |
| `progress` | `number` |  | From 0 to 100, while it is on its way. |
| `error` | text or elements |  | What went wrong. |
| `onRemove` | `() => void` |  | Shows a button to take it away, and runs when it is pressed. |
| `labels` | `{ remove }` |  | The words that it says itself, for another language. |

Every part also takes `class`, and what the element it draws takes, such as `id` and `onClick`.

## Keys

| Key | Does |
| --- | --- |
| Enter, Space | on the button: opens the window to choose files |

## Change its look

### Values to change

Its look comes from these. Set one in [your theme](theming.md#change-a-value) for all components, or on this one with a class such as `[--radius-panel:0px]`.

| Value | What it is here |
| --- | --- |
| `--color-danger` | red, for errors |
| `--color-danger-text` | red text |
| `--color-edge` | the border of a control |
| `--color-ink` | text |
| `--color-primary` | the main colour |
| `--color-quiet` | quiet text |
| `--color-ring` | the ring of the focus |
| `--color-soft` | quiet backgrounds, and what is under the pointer |
| `--radius-panel` | the corners of a panel |

### States

Put one of these before a class, and the class counts only then.

| Before a class | Counts while |
| --- | --- |
| `data-over:` | files are held above it |

### Your own copy

When classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](https://github.com/BrishStack/ui/blob/main/src/libraries/brishstack/file-upload/index.tsx).

```sh
npx bsui add file-upload
```
