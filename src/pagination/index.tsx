import { bx } from '@brishstack/css/merge';
import { ChevronLeftIcon, ChevronRightIcon } from '@brishstack/icons/jsx';
import { type Renderable, splitProps } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { createControllable } from '@brishstack/primitives/internal';
import { type PaginationRootProps, Pagination as Primitive } from '@brishstack/primitives/pagination';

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

// They start at 24px and grow to their size, so that a phone has them on one line for as long as they fit.
const cell =
  'inline-grid size-8.5 max-w-8.5 min-w-max grow basis-6 cursor-pointer place-items-center rounded-control px-1 no-underline tabular-nums outline-offset-2 hover:bg-soft focus-visible:outline-2 focus-visible:outline-ring aria-disabled:cursor-not-allowed aria-disabled:opacity-40 aria-[current=page]:rounded-ee-corner aria-[current=page]:bg-primary aria-[current=page]:font-semibold aria-[current=page]:text-on-primary [&_svg]:size-4.5';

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
      class={bx('flex max-w-full flex-wrap items-center gap-0.75 text-sm', own.class)}
    >
      <Primitive.Previous {...link(page() - 1)} aria-label={own.labels?.previous ?? 'Previous page'} class={cell}>
        <ChevronLeftIcon class="rtl:-scale-x-100" />
      </Primitive.Previous>
      <Primitive.Items>
        {(n) => (
          <Primitive.Item {...link(n)} page={n} aria-label={own.labels?.page?.(n) ?? `Page ${n}`} class={cell}>
            {n}
          </Primitive.Item>
        )}
      </Primitive.Items>
      <Primitive.Next {...link(page() + 1)} aria-label={own.labels?.next ?? 'Next page'} class={cell}>
        <ChevronRightIcon class="rtl:-scale-x-100" />
      </Primitive.Next>
    </Primitive.Root>
  );
}
