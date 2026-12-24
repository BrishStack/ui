import { type ContextMenuRootProps, ContextMenu as Primitive } from '@brishstack/primitives/context-menu';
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

/** A menu on an area: right-click, the menu key, or a long touch. Give `Content` an `aria-label`. */
export const ContextMenu = {
  Root: Primitive.Root,
  Trigger: Primitive.Trigger,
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
export type { ContextMenuRootProps };
