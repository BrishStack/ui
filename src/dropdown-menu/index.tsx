import { mergeProps, type Renderable } from '@brishstack/js';
import { type DropdownMenuRootProps, DropdownMenu as Primitive } from '@brishstack/primitives/dropdown-menu';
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
import type { Part } from '../internal/part.js';

function Root(props: DropdownMenuRootProps): Renderable {
  return <Primitive.Root {...mergeProps({ offset: 6 }, props)} />;
}

/** A button that opens a menu of actions. To choose a value, use a Select. */
export const DropdownMenu = {
  Root,
  Trigger: Primitive.Trigger as Part<'button'>,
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
export type { DropdownMenuRootProps };
