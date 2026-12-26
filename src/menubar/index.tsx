import { bx } from '@brishstack/css/merge';
import { mergeProps, type Renderable } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { Menubar as Primitive } from '@brishstack/primitives/menubar';
import {
  MenuCheckboxItem,
  MenuContent,
  MenuGroup,
  MenuItem,
  MenuLabel,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuShortcut,
  MenuSub,
  MenuSubTrigger,
} from '../internal/menu.js';

function Root(props: PartProps<'div'>): Renderable {
  return (
    <Primitive.Root
      {...props}
      class={bx(
        'inline-flex max-w-full flex-wrap gap-0.5 rounded-control border border-line bg-surface p-0.75 text-sm text-ink',
        props.class,
      )}
    />
  );
}

/** One menu of the bar: its `Trigger` and `Content`. */
function Menu(props: Parameters<typeof Primitive.Menu>[0]): Renderable {
  return <Primitive.Menu {...mergeProps({ offset: 8 }, props)} />;
}

function Trigger(props: PartProps<'button'>): Renderable {
  return (
    <Primitive.Trigger
      {...props}
      class={bx(
        'min-h-7.5 cursor-default rounded-[max(0px,calc(var(--radius-control)-3px))] px-2.75 font-[550] outline-none hover:bg-soft focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring data-[state=open]:rounded-ee-[min(max(0px,calc(var(--radius-control)-3px)),var(--radius-corner))] data-[state=open]:bg-soft',
        props.class,
      )}
    />
  );
}

/** A row of menus, as in a desktop application. Name `Root` with `aria-label`. For a website, use links. */
export const Menubar = {
  Root,
  Menu,
  Trigger,
  Content: MenuContent,
  Item: MenuItem,
  CheckboxItem: MenuCheckboxItem,
  RadioGroup: MenuRadioGroup,
  RadioItem: MenuRadioItem,
  Group: MenuGroup,
  Label: MenuLabel,
  Separator: MenuSeparator,
  Shortcut: MenuShortcut,
  Sub: MenuSub,
  SubTrigger: MenuSubTrigger,
  SubContent: MenuContent,
};
