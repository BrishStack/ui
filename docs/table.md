# Table

```tsx
import { Table } from '@brishstack/ui/table';

<Table.Root aria-label="Orders">
  <Table.Header>
    <Table.Row>
      <Table.Head>Order</Table.Head>
      <Table.Head class="text-end">Total</Table.Head>
    </Table.Row>
  </Table.Header>
  <Table.Body>
    <Table.Row>
      <Table.Cell>1042</Table.Cell>
      <Table.Cell class="text-end">৳1,240</Table.Cell>
    </Table.Row>
  </Table.Body>
</Table.Root>
```

- Name it with a `Table.Caption` or with `aria-label`.
- A table wider than its place scrolls sideways, by keyboard too.
- Digits are equally wide. Put numbers at the end with `class="text-end"`, so that they line up.
- `data-selected` marks a chosen row: `<Table.Row data-selected="">`.
- It does not sort or filter. For names with one value each, use a [DescriptionList](description-list.md).
