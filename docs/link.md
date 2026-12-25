# Link

Leads to another page, from inside a text or alone. What happens on this page is a [Button](button.md).

```tsx live
import { Link } from '@brishstack/ui/link';
import { Text } from '@brishstack/ui/text';

export default () => (
  <Text>
    By ordering you accept the <Link href="#terms">terms</Link>. Questions? See our{' '}
    <Link href="https://example.com" external>
      shop on the map
    </Link>
    .
  </Text>
);
```

## Good to know

- `external` opens a new tab and says so to screen readers. Change the words with `externalLabel`.
- For your router's link, use `as`: `<Link as={RouterLink} href="/terms">`.
- It is always underlined, so that it stands out without its colour.
