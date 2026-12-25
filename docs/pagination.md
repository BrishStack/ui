# Pagination

The page numbers under a long list, to go from one page of it to another.

```tsx live
import { Pagination } from '@brishstack/ui/pagination';

export default () => <Pagination count={5} defaultPage={2} />;
```

## Props

| Prop | Values | Default |
| --- | --- | --- |
| `count` | how many pages there are | required |
| `page`, `defaultPage` | the page people are on | 1 |
| `onPageChange` | runs with the number of the new page |  |
| `siblings` | pages shown on each side of it | 1 |
| `href` | the address of a page |  |

## Good to know

- With `` href={(page) => `/orders?page=${page}`} `` the pages are links, which can be shared, opened in a new tab and found by search engines.
- In another language: `` labels={{ root: 'পাতা', previous: 'আগের', next: 'পরের', page: (n) => `পাতা ${n}` }} ``.
