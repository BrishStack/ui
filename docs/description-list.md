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

## From an object

```tsx live
import { For } from '@brishstack/js';
import { DescriptionList } from '@brishstack/ui/description-list';

const order = { Number: '1042', Customer: 'Ana Silva', Total: '€48.00' };

export default () => (
  <DescriptionList.Root class="max-w-xs">
    <For each={Object.entries(order)}>
      {([name, value]) => (
        <>
          <DescriptionList.Term>{name}</DescriptionList.Term>
          <DescriptionList.Details>{value}</DescriptionList.Details>
        </>
      )}
    </For>
  </DescriptionList.Root>
);
```

## More than words

```tsx live
import { Badge } from '@brishstack/ui/badge';
import { DescriptionList } from '@brishstack/ui/description-list';
import { Link } from '@brishstack/ui/link';

export default () => (
  <DescriptionList.Root class="max-w-xs">
    <DescriptionList.Term>State</DescriptionList.Term>
    <DescriptionList.Details>
      <Badge variant="success">Paid</Badge>
    </DescriptionList.Details>
    <DescriptionList.Term>Receipt</DescriptionList.Term>
    <DescriptionList.Details>
      <Link href="#receipt">Download</Link>
    </DescriptionList.Details>
  </DescriptionList.Root>
);
```

## Make it look different

```tsx live
import { DescriptionList } from '@brishstack/ui/description-list';

export default () => (
  <DescriptionList.Root class="max-w-xs rounded-panel bg-soft p-4">
    <DescriptionList.Term class="font-semibold text-ink">
      Width
    </DescriptionList.Term>
    <DescriptionList.Details>40 cm</DescriptionList.Details>
    <DescriptionList.Term class="font-semibold text-ink">
      Height
    </DescriptionList.Term>
    <DescriptionList.Details>25 cm</DescriptionList.Details>
  </DescriptionList.Root>
);
```

## Good to know

- For several things with the same details, use a [Table](table.md).

<!-- Written by `npm run guides`. Change `scripts/words.mjs`, or the comments in the source. -->

## Parts

| Part | What it is |
| --- | --- |
| `DescriptionList.Root` | The list. |
| `DescriptionList.Term` | The name of something. |
| `DescriptionList.Details` | What it is. |

## Props

Every part also takes `class`, and what the element it draws takes, such as `id` and `onClick`.

## Change its look

### Values to change

Its look comes from these. Set one in [your theme](theming.md#change-a-value) for all components, or on this one with a class such as `[--color-ink:teal]`.

| Value | What it is here |
| --- | --- |
| `--color-ink` | text |
| `--color-quiet` | quiet text |

### Your own copy

When classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](https://github.com/BrishStack/ui/blob/main/src/libraries/brishstack/description-list/index.tsx).

```sh
npx bsui add description-list
```
