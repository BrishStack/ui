import type { VariantProps } from '@brishstack/css/merge';
import { type Renderable, splitProps } from '@brishstack/js';
import { Dialog } from '../dialog/index.js';
import { Window, type WindowProps } from '../internal/window.js';
import * as look from '../../../components/sheet/look.js';

export type SheetContentProps = WindowProps & Omit<VariantProps<typeof look.choices>, 'class' | 'className'>;

/** The panel, against one side of the screen: `start`, `end`, `top` or `bottom`. */
function Content(props: SheetContentProps): Renderable {
  const [own, rest] = splitProps(props, ['side', 'class']);
  return <Window {...rest} class={look.contentClass({ side: own.side, class: own.class })} />;
}

/** A dialog at the side of the screen, for filters, a menu or details. Its other parts are a Dialog's. */
export const Sheet = {
  Root: Dialog.Root,
  Trigger: Dialog.Trigger,
  Content,
  Title: Dialog.Title,
  Description: Dialog.Description,
  Body: Dialog.Body,
  Footer: Dialog.Footer,
  Close: Dialog.Close,
};
