# Text

A paragraph in the sizes and colours of the theme.

```tsx live
import { Text } from '@brishstack/ui/text';

export default () => (
  <div class="grid gap-2">
    <Text size="lg">A strong black tea from the banks of the Brahmaputra.</Text>
    <Text>Four minutes in water that has just boiled.</Text>
    <Text tone="quiet" size="sm">
      Prices include VAT.
    </Text>
  </div>
);
```

## Props

| Prop | Values | Default |
| --- | --- | --- |
| `size` | `sm`, `md`, `lg` | `md` |
| `tone` | `ink`, `quiet`, `primary`, `success`, `warning`, `danger`, `info` | `ink` |

## Good to know

- A paragraph. Use `as="span"` for words inside one.
- Lines stay short enough to read. `class="max-w-none"` lets them run on.
