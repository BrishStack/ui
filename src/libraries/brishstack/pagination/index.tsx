import { bx } from '@brishstack/css/merge';
import { ChevronLeftIcon, ChevronRightIcon } from '@brishstack/icons/jsx';
import { type Renderable, splitProps } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { createControllable } from '@brishstack/primitives/internal';
import { type PaginationRootProps, Pagination as Primitive } from '@brishstack/primitives/pagination';
import * as look from '../../../components/pagination/look.js';

export type PaginationProps = Omit<PaginationRootProps, 'children'> & {
  /** Makes links instead of buttons, so that each page has its own address. */
  href?: ((page: number) => string) | undefined;
  labels?:
    | {
        root?: string | undefined;
        previous?: string | undefined;
        next?: string | undefined;
        page?: ((page: number) => string) | undefined;
      }
    | undefined;
};

/** The pages of a long list. */
export function Pagination(props: PaginationProps): Renderable {
  const [own, rest] = splitProps(props, ['href', 'labels', 'class', 'page', 'defaultPage', 'onPageChange']);
  const [page, setPage] = createControllable({
    value: () => own.page,
    defaultValue: own.defaultPage ?? 1,
    onChange: (next) => own.onPageChange?.(next),
  });
  /** What makes a control a link to `to`. With nowhere to go it has no `href`, and says itself that it is a link. */
  const link = (to: number) => {
    if (!own.href) return {};
    const target = to >= 1 && to <= props.count ? { href: own.href(to) } : { role: 'link' };
    return { as: 'a', ...target } as PartProps<'button'>;
  };
  return (
    <Primitive.Root
      aria-label={own.labels?.root ?? 'Pages'}
      {...rest}
      page={page()}
      onPageChange={setPage}
      class={bx(look.root, own.class)}
    >
      <Primitive.Previous {...link(page() - 1)} aria-label={own.labels?.previous ?? 'Previous page'} class={look.cell}>
        <ChevronLeftIcon class={look.previous} />
      </Primitive.Previous>
      <Primitive.Items>
        {(n) => (
          <Primitive.Item {...link(n)} page={n} aria-label={own.labels?.page?.(n) ?? `Page ${n}`} class={look.cell}>
            {n}
          </Primitive.Item>
        )}
      </Primitive.Items>
      <Primitive.Next {...link(page() + 1)} aria-label={own.labels?.next ?? 'Next page'} class={look.cell}>
        <ChevronRightIcon class={look.next} />
      </Primitive.Next>
    </Primitive.Root>
  );
}
