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

## From your data, sorted

The table shows the rows in the order that you give. A button in the head changes it, and `aria-sort` tells screen readers:

```tsx live height=290
import { ArrowDownIcon, ArrowUpIcon } from '@brishstack/icons/jsx';
import { For, Show, signal } from '@brishstack/js';
import { Button } from '@brishstack/ui/button';
import { Table } from '@brishstack/ui/table';

const cities = [
  { name: 'Lisbon', people: 545_000 },
  { name: 'Oslo', people: 709_000 },
  { name: 'Bern', people: 134_000 },
];

export default () => {
  const [up, setUp] = signal(true);
  const rows = () =>
    [...cities].sort((a, b) => (up() ? a.people - b.people : b.people - a.people));

  return (
    <Table.Root>
      <Table.Caption>Cities and their people</Table.Caption>
      <Table.Header>
        <Table.Row>
          <Table.Head>City</Table.Head>
          <Table.Head
            class="text-end"
            aria-sort={up() ? 'ascending' : 'descending'}
          >
            <Button size="sm" variant="ghost" onClick={() => setUp(!up())}>
              People{' '}
              <Show when={up()} fallback={<ArrowDownIcon />}>
                <ArrowUpIcon />
              </Show>
            </Button>
          </Table.Head>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        <For each={rows()}>
          {(city) => (
            <Table.Row>
              <Table.Cell>{city.name}</Table.Cell>
              <Table.Cell class="text-end">
                {city.people.toLocaleString('en')}
              </Table.Cell>
            </Table.Row>
          )}
        </For>
      </Table.Body>
    </Table.Root>
  );
};
```

## Choose rows, and a total

```tsx live height=280
import { For, signal } from '@brishstack/js';
import { Checkbox } from '@brishstack/ui/checkbox';
import { Table } from '@brishstack/ui/table';

const parts = [
  { name: 'Lamp', price: 40 },
  { name: 'Shelf', price: 65 },
];

export default () => {
  const [chosen, setChosen] = signal(['Lamp']);
  const total = () =>
    parts
      .filter((part) => chosen().includes(part.name))
      .reduce((sum, part) => sum + part.price, 0);

  return (
    <Table.Root aria-label="Parts">
      <Table.Body>
        <For each={parts}>
          {(part) => (
            <Table.Row
              data-selected={chosen().includes(part.name) ? '' : undefined}
            >
              <Table.Cell>
                <Checkbox
                  checked={chosen().includes(part.name)}
                  onCheckedChange={(on) =>
                    setChosen(
                      on
                        ? [...chosen(), part.name]
                        : chosen().filter((name) => name !== part.name),
                    )
                  }
                >
                  {part.name}
                </Checkbox>
              </Table.Cell>
              <Table.Cell class="text-end">€{part.price}</Table.Cell>
            </Table.Row>
          )}
        </For>
      </Table.Body>
      <Table.Footer>
        <Table.Row>
          <Table.Cell>Total</Table.Cell>
          <Table.Cell class="text-end">€{total()}</Table.Cell>
        </Table.Row>
      </Table.Footer>
    </Table.Root>
  );
};
```

## Make it look different

```tsx live height=210
import { Table } from '@brishstack/ui/table';

export default () => (
  <Table.Root aria-label="Times" class="rounded-none border-0">
    <Table.Header>
      <Table.Row>
        <Table.Head class="bg-transparent">Day</Table.Head>
        <Table.Head class="bg-transparent">Open</Table.Head>
      </Table.Row>
    </Table.Header>
    <Table.Body>
      <Table.Row class="odd:bg-soft">
        <Table.Cell class="py-1.5">Monday</Table.Cell>
        <Table.Cell class="py-1.5">9 to 18</Table.Cell>
      </Table.Row>
      <Table.Row class="odd:bg-soft">
        <Table.Cell class="py-1.5">Tuesday</Table.Cell>
        <Table.Cell class="py-1.5">9 to 20</Table.Cell>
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

<!-- Written by `npm run guides`. Change `scripts/words.mjs`, or the comments in the source. -->

## Parts

| Part | What it is |
| --- | --- |
| `Table.Root` | The table, in a box that scrolls sideways. |
| `Table.Caption` | What the table is about. |
| `Table.Header` | The rows with the names of the columns. |
| `Table.Body` | The rows with the data. |
| `Table.Footer` | The rows with the totals. |
| `Table.Row` | One row. |
| `Table.Head` | The name of a column. |
| `Table.Cell` | One value. |

## Props

Every part also takes `class`, and what the element it draws takes, such as `id` and `onClick`.

## Change its look

### Values to change

Its look comes from these. Set one in [your theme](theming.md#change-a-value) for all components, or on this one with a class such as `[--radius-panel:0px]`.

| Value | What it is here |
| --- | --- |
| `--color-ink` | text |
| `--color-line` | thin lines |
| `--color-quiet` | quiet text |
| `--color-ring` | the ring of the focus |
| `--color-soft` | quiet backgrounds, and what is under the pointer |
| `--color-surface` | its background |
| `--radius-panel` | the corners of a panel |

### States

Put one of these before a class, and the class counts only then.

| Before a class | Counts while |
| --- | --- |
| `data-selected:` | the row is chosen |

### Your own copy

When classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](https://github.com/BrishStack/ui/blob/main/src/libraries/brishstack/table/index.tsx).

```sh
npx bsui add table
```
