# Pagination

```tsx
import { Pagination } from '@brishstack/ui/pagination';

<Pagination count={12} page={page()} onPageChange={setPage} />
<Pagination count={12} page={3} href={(page) => `/orders?page=${page}`} />
```

| Prop | Values | Default |
| --- | --- | --- |
| `count` | how many pages there are | required |
| `page`, `defaultPage` | the page people are on | 1 |
| `siblings` | pages shown on each side of it | 1 |
| `href` | the address of a page |  |

- With `href` the pages are links, which can be shared, opened in a new tab and found by search engines.
- In another language: `labels={{ root: 'পাতা', previous: 'আগের', next: 'পরের', page: (n) => `পাতা ${n}` }}`.
