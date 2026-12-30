import { bx } from '@brishstack/css/merge';
import { ChevronRightIcon } from '@brishstack/icons/jsx';
import { type Renderable, splitProps } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { TreeView as Primitive, type TreeViewRootProps } from '@brishstack/primitives/tree-view';
import * as look from '../../../components/tree-view/look.js';

function Root(props: TreeViewRootProps): Renderable {
  return <Primitive.Root {...props} class={bx(look.root, props.class)} />;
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
          {branch ? <ChevronRightIcon data-part="arrow" class={look.itemIcon} /> : <span class={look.space} />}
          {own.icon}
        </>
      }
      class={bx(look.item, own.class)}
    />
  );
}

/** Things inside things, such as folders. Name `Root` with `aria-label`. */
export const TreeView = { Root, Item };
export type { TreeViewRootProps };
