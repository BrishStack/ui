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

## Hold the tags yourself

```tsx live height=190
import { signal } from '@brishstack/js';
import { TagsInput } from '@brishstack/ui/tags-input';
import { Text } from '@brishstack/ui/text';

export default () => {
  const [tags, setTags] = signal(['garden', 'summer']);

  return (
    <div class="grid w-full max-w-sm gap-3">
      <TagsInput
        aria-label="Tags"
        value={tags()}
        onValueChange={(next) => setTags(next.map((tag) => tag.toLowerCase()))}
      />
      <Text role="status" size="sm" tone="quiet">
        {tags()
          .map((tag) => `#${tag}`)
          .join(' ') || 'No tags'}
      </Text>
    </div>
  );
};
```

## Make it look different

```tsx live
import { TagsInput } from '@brishstack/ui/tags-input';

export default () => (
  <TagsInput
    aria-label="Guests"
    defaultValue={['Ana', 'Ben']}
    class="max-w-sm border-transparent bg-soft [--radius-control:0px]"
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

<!-- Written by `npm run guides`. Change `scripts/words.mjs`, or the comments in the source. -->

## Props

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `defaultValue` | `string[]` |  | The value at the start. It looks after itself from there. |
| `onValueChange` | `(value: string[]) => void` |  | Runs with the new value. |
| `delimiter` | `string` | `','` | Typing or pasting this ends a tag. |
| `disabled` | `boolean` | `false` | Cannot be used, and is not sent with a form. |
| `value` | `string[]` |  | The tags, a list of texts. Use it with `onValueChange`. |
| `max` | `number` |  | The most tags. |
| `name` | `string` |  | Its name in a form. Give one, and it is sent. |
| `required` | `boolean` |  | With a name: the form is not sent while there is no tag. |
| `labels` | `{ remove }` |  | The words that it says itself, for another language. |

It also takes `class`, and what the element it draws takes, such as `id` and `onClick`.

## Keys

| Key | Does |
| --- | --- |
| Enter, or the delimiter | adds the tag |
| Backspace in the empty field | removes the last tag |
| Enter, Space on a remove button | removes that tag |

## Change its look

### Values to change

Its look comes from these. Set one in [your theme](theming.md#change-a-value) for all components, or on this one with a class such as `[--radius-control:0px]`.

| Value | What it is here |
| --- | --- |
| `--color-line` | thin lines |
| `--color-ring` | the ring of the focus |
| `--color-soft` | quiet backgrounds, and what is under the pointer |
| `--radius-control` | its round corners |

### Your own copy

When classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](https://github.com/BrishStack/ui/blob/main/src/libraries/brishstack/tags-input/index.tsx).

```sh
npx bsui add tags-input
```
