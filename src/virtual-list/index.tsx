import { bx } from '@brishstack/css/merge';
import { type Renderable, splitProps } from '@brishstack/js';
import { VirtualList as Primitive, type VirtualListProps as PrimitiveProps } from '@brishstack/primitives/virtual-list';

export type VirtualListProps = Omit<PrimitiveProps, 'height' | 'itemSize'> & {
  /** In pixels. Default: 320. */
  height?: number | undefined;
  /** The height of a row in pixels, or of each by its index. Default: 44. */
  itemSize?: PrimitiveProps['itemSize'] | undefined;
};

/** A very long list: only the rows that show are on the page. Name it with `aria-label`. */
export function VirtualList(props: VirtualListProps): Renderable {
  const [own, rest] = splitProps(props, ['height', 'itemSize', 'class', 'children']);
  return (
    <Primitive
      {...rest}
      height={own.height ?? 320}
      itemSize={own.itemSize ?? 44}
      class={bx(
        'w-full min-w-0 overscroll-contain rounded-panel border border-line bg-surface text-sm text-ink [scrollbar-color:var(--color-edge)_transparent] [scrollbar-width:thin] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
        own.class,
      )}
    >
      {(index) => (
        <div class="flex h-full min-w-0 items-center gap-3 border-b border-line px-3.5">{own.children(index)}</div>
      )}
    </Primitive>
  );
}
