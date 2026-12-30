import { bx } from '@brishstack/css/merge';
import type { Renderable } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { type AlertDialogRootProps, AlertDialog as Primitive } from '@brishstack/primitives/alert-dialog';
import { Dialog, type DialogContentProps } from '../dialog/index.js';
import type { Part } from '../internal/part.js';
import * as look from '../../../components/alert-dialog/look.js';

/** The question over its backdrop. There is no cross and a press outside does nothing: it wants an answer. */
function Content(props: Omit<DialogContentProps, 'closeButton'>): Renderable {
  return <Dialog.Content size="sm" {...props} closeButton={false} />;
}

function Title(props: PartProps<'h2'>): Renderable {
  return <Dialog.Title {...props} class={bx(look.title, props.class)} />;
}

/** A question that must be answered. For the usual "are you sure", `ConfirmDialog` is shorter. */
export const AlertDialog = {
  Root: Primitive.Root,
  Trigger: Dialog.Trigger,
  Content,
  Title,
  Description: Dialog.Description,
  Body: Dialog.Body,
  Footer: Dialog.Footer,
  Cancel: Primitive.Cancel as Part<'button'>,
  Action: Primitive.Action as Part<'button'>,
};
export type { AlertDialogRootProps };
