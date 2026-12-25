# IconButton

A square button with an icon in place of words, for an action that people know by its sign.

```tsx live
import { CopyIcon, EditIcon, TrashIcon } from '@brishstack/icons/jsx';
import { IconButton } from '@brishstack/ui/icon-button';

export default () => (
  <>
    <IconButton label="Edit">
      <EditIcon />
    </IconButton>
    <IconButton label="Copy" variant="ghost">
      <CopyIcon />
    </IconButton>
    <IconButton label="Delete" variant="danger">
      <TrashIcon />
    </IconButton>
  </>
);
```

## Good to know

- `label` is required: it is the only name the button has.
- While `loading`, the spinner takes the place of the icon.
- Everything else is as in [Button](button.md).
