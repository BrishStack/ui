# Link

```tsx
import { Link } from '@brishstack/ui/link';

<Link href="/terms">Terms</Link>
<Link href="https://example.com" external>Documentation</Link>
```

- `external` opens a new tab and says so to screen readers. Change the words with `externalLabel`.
- For your router's link, use `as`: `<Link as={RouterLink} href="/terms">`.
- It is always underlined, so that it stands out without its colour.
