# Breadcrumb

Where a page is in a site with several levels, and the links back up.

```tsx live
import { Breadcrumb } from '@brishstack/ui/breadcrumb';

export default () => (
  <Breadcrumb.Root>
    <Breadcrumb.Link href="#shop">Shop</Breadcrumb.Link>
    <Breadcrumb.Link href="#black">Black tea</Breadcrumb.Link>
    <Breadcrumb.Page>Assam</Breadcrumb.Page>
  </Breadcrumb.Root>
);
```

## Good to know

- `Page` is the page people are on, and comes last. The arrows come by themselves.
- `Item` holds anything else on the way, such as a [DropdownMenu](dropdown-menu.md) with the steps left out.
- In another language, name it: `<Breadcrumb.Root aria-label="আপনি এখানে">`.
