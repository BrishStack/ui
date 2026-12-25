# DescriptionList

Names with their values beside them, such as the details of one order.

```tsx live
import { DescriptionList } from '@brishstack/ui/description-list';

export default () => (
  <DescriptionList.Root class="max-w-xs">
    <DescriptionList.Term>Origin</DescriptionList.Term>
    <DescriptionList.Details>Assam, India</DescriptionList.Details>
    <DescriptionList.Term>Picked</DescriptionList.Term>
    <DescriptionList.Details>June 2026</DescriptionList.Details>
    <DescriptionList.Term>Weight</DescriptionList.Term>
    <DescriptionList.Details>100 g</DescriptionList.Details>
  </DescriptionList.Root>
);
```

## Good to know

- For several things with the same details, use a [Table](table.md).
