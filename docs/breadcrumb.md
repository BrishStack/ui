# Breadcrumb

```tsx
import { Breadcrumb } from '@brishstack/ui/breadcrumb';

<Breadcrumb.Root>
  <Breadcrumb.Link href="/">Shop</Breadcrumb.Link>
  <Breadcrumb.Link href="/black">Black tea</Breadcrumb.Link>
  <Breadcrumb.Page>Assam</Breadcrumb.Page>
</Breadcrumb.Root>
```

- `Page` is the page people are on, and comes last. The arrows come by themselves.
- `Item` holds anything else on the way, such as a [DropdownMenu](dropdown-menu.md) with the steps left out.
- In another language, name it: `<Breadcrumb.Root aria-label="আপনি এখানে">`.
