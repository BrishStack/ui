import { ChevronDownIcon } from '@brishstack/icons/jsx';
import { createContext, type Renderable, splitProps, useContext } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { Button, type ButtonOwnProps, type ButtonProps } from '../button/index.js';
import { ButtonGroup } from '../button-group/index.js';
import { DropdownMenu, type DropdownMenuRootProps } from '../dropdown-menu/index.js';
import { IconButton } from '../icon-button/index.js';
import type { Part } from '../internal/part.js';

type Look = Pick<ButtonOwnProps, 'variant' | 'size'>;
const LookContext = /* @__PURE__ */ createContext<Look>({});

export type SplitButtonRootProps = PartProps<'div'> & Look & Omit<DropdownMenuRootProps, 'children'>;

function Root(props: SplitButtonRootProps): Renderable {
  const [menu, look, rest] = splitProps(
    props,
    ['open', 'defaultOpen', 'onOpenChange', 'placement', 'offset'],
    ['variant', 'size'],
  );
  return (
    <LookContext.Provider value={look}>
      {/* The arrow is at the end, so that is where the menu hangs from. */}
      <DropdownMenu.Root {...menu} placement={menu.placement ?? 'bottom-end'}>
        <ButtonGroup {...rest} />
      </DropdownMenu.Root>
    </LookContext.Provider>
  );
}

/** The main action. */
function Action(props: ButtonProps): Renderable {
  const look = useContext(LookContext);
  return <Button variant={look.variant} size={look.size} {...(props as ButtonOwnProps)} />;
}

/** The arrow that opens the rest. `label` says what that is. */
function Trigger(props: Omit<PartProps<'button'>, 'as' | 'render'> & { label: string }): Renderable {
  const look = useContext(LookContext);
  const [own, rest] = splitProps(props, ['label', 'children']);
  return (
    <DropdownMenu.Trigger as={IconButton} label={own.label} variant={look.variant} size={look.size} {...rest}>
      {own.children ?? <ChevronDownIcon />}
    </DropdownMenu.Trigger>
  );
}

/** One action you usually want, and a menu with its variations. The menu parts are a DropdownMenu's. */
export const SplitButton = {
  Root,
  Action: Action as Part<'button', ButtonOwnProps>,
  Trigger,
  Content: DropdownMenu.Content,
  Item: DropdownMenu.Item,
  Separator: DropdownMenu.Separator,
};
