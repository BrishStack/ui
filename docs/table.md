# Table

Rows and columns, to compare several things by the same details.

```tsx live
import { Badge } from '@brishstack/ui/badge';
import { Table } from '@brishstack/ui/table';

export default () => (
  <Table.Root aria-label="Orders">
    <Table.Header>
      <Table.Row>
        <Table.Head>Order</Table.Head>
        <Table.Head>State</Table.Head>
        <Table.Head class="text-end">Total</Table.Head>
      </Table.Row>
    </Table.Header>
    <Table.Body>
      <Table.Row>
        <Table.Cell>1042</Table.Cell>
        <Table.Cell>
          <Badge variant="success">Paid</Badge>
        </Table.Cell>
        <Table.Cell class="text-end">৳1,240</Table.Cell>
      </Table.Row>
      <Table.Row>
        <Table.Cell>1041</Table.Cell>
        <Table.Cell>
          <Badge variant="warning">Late</Badge>
        </Table.Cell>
        <Table.Cell class="text-end">৳860</Table.Cell>
      </Table.Row>
    </Table.Body>
  </Table.Root>
);
```

## Good to know

- Name it with a `Table.Caption` or with `aria-label`.
- A table wider than its place scrolls sideways, by keyboard too.
- Digits are equally wide. Put numbers at the end with `class="text-end"`, so that they line up.
- `data-selected` marks a chosen row: `<Table.Row data-selected="">`.
- It does not sort or filter. For names with one value each, use a [DescriptionList](description-list.md).
