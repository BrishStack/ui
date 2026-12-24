import { bx } from '@brishstack/css/merge';
import { ChevronRightIcon } from '@brishstack/icons/jsx';
import { type Renderable, splitProps } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { TreeView as Primitive, type TreeViewRootProps } from '@brishstack/primitives/tree-view';

function Root(props: TreeViewRootProps): Renderable {
  return <Primitive.Root {...props} class={bx('grid w-full min-w-0 grid-cols-1 text-sm text-ink', props.class)} />;
}

export type TreeViewItemProps = PartProps<'li'> & {
  value: string;
  label: string;
  /** An icon before the label. */
  icon?: Renderable;
};

/** One line, with its children nested in it. Its row is `[data-tree-row]`: the item itself holds the children too. */
function Item(props: TreeViewItemProps): Renderable {
  const [own, rest] = splitProps(props, ['icon', 'class']);
  // Asking whether there are children must not build them.
  const branch = 'children' in props;
  return (
    <Primitive.Item
      {...(rest as TreeViewItemProps)}
      before={
        <>
          {branch ? <ChevronRightIcon data-part="arrow" class="text-quiet" /> : <span class="w-4.5 shrink-0" />}
          {own.icon}
        </>
      }
      class={bx(
        'cursor-default outline-none [&>ul]:ps-4.5',
        '[&>[data-tree-row]]:flex [&>[data-tree-row]]:min-h-8.5 [&>[data-tree-row]]:items-center [&>[data-tree-row]]:gap-1.75 [&>[data-tree-row]]:rounded-control [&>[data-tree-row]]:px-2 [&>[data-tree-row]:hover]:bg-soft',
        '[&>[data-tree-row]>svg]:size-4.5 [&>[data-tree-row]>svg]:shrink-0 [&>[data-tree-row]>[data-tree-label]]:min-w-0 [&>[data-tree-row]>[data-tree-label]]:truncate',
        'rtl:[&>[data-tree-row]>[data-part=arrow]]:-scale-x-100 [&[aria-expanded=true]>[data-tree-row]>[data-part=arrow]]:rotate-90',
        '[&[aria-selected=true]>[data-tree-row]]:rounded-ee-corner [&[aria-selected=true]>[data-tree-row]]:bg-soft [&[aria-selected=true]>[data-tree-row]]:font-semibold [&[aria-selected=true]>[data-tree-row]]:text-primary-text',
        '[&:focus-visible>[data-tree-row]]:outline-2 [&:focus-visible>[data-tree-row]]:-outline-offset-2 [&:focus-visible>[data-tree-row]]:outline-ring',
        own.class,
      )}
    />
  );
}

/** Things inside things, such as folders. Name `Root` with `aria-label`. */
export const TreeView = { Root, Item };
export type { TreeViewRootProps };
