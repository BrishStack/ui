import { bx } from '@brishstack/css/merge';
import { onMount, type Renderable, splitProps, untrack } from '@brishstack/js';
import { createControllable } from '@brishstack/primitives/internal';
import { Command, type CommandRootProps } from '../command/index.js';
import { Dialog, type DialogRootProps } from '../dialog/index.js';
import * as look from '../../../components/command-dialog/look.js';

export type CommandDialogProps = CommandRootProps &
  Pick<DialogRootProps, 'open' | 'defaultOpen' | 'onOpenChange'> & {
    /** A letter that opens and closes it from anywhere, with Ctrl or Command: `k`. */
    hotkey?: string | undefined;
  };

/** A Command over the page. It closes when a command runs. */
export function CommandDialog(props: CommandDialogProps): Renderable {
  const [own, rest] = splitProps(props, ['open', 'defaultOpen', 'onOpenChange', 'hotkey', 'class', 'onClick']);
  const [open, setOpen] = createControllable<boolean>({
    value: () => own.open,
    defaultValue: own.defaultOpen ?? false,
    onChange: (next) => own.onOpenChange?.(next),
  });
  onMount(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (!own.hotkey || event.key.toLowerCase() !== own.hotkey.toLowerCase()) return;
      if (!(event.ctrlKey || event.metaKey) || event.altKey || event.shiftKey || event.defaultPrevented) return;
      event.preventDefault();
      setOpen(!untrack(open));
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  });
  const onClick = (event: MouseEvent) => {
    (own.onClick as ((event: MouseEvent) => void) | undefined)?.(event);
    const item = (event.target as Element).closest('[role=option]');
    if (item && item.getAttribute('aria-disabled') !== 'true' && !event.defaultPrevented) setOpen(false);
  };
  return (
    <Dialog.Root open={open()} onOpenChange={setOpen}>
      {/* High on the page, so that it does not move while the list gets shorter. */}
      <Dialog.Content closeButton={false} class={look.content}>
        <Dialog.Title class={look.title}>{props.label}</Dialog.Title>
        <Command.Root {...rest} onClick={onClick} class={bx(look.command, own.class)} />
      </Dialog.Content>
    </Dialog.Root>
  );
}
