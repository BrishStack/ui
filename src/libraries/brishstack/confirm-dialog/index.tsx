import { createUniqueId, type Renderable, Show, signal, untrack } from '@brishstack/js';
import { createControllable } from '@brishstack/primitives/internal';
import { AlertDialog } from '../alert-dialog/index.js';
import { Button, type ButtonOwnProps } from '../button/index.js';
import { Input } from '../input/index.js';
import { Label } from '../label/index.js';
import * as look from '../../../components/confirm-dialog/look.js';

export type ConfirmDialogProps = {
  title: Renderable;
  /** What will happen. Screen readers read it with the title. */
  description: Renderable;
  /** What the main button says and does: `Delete`, not `OK`. */
  action: Renderable;
  /** Default `'danger'`. */
  variant?: ButtonOwnProps['variant'];
  /** A word to type first, for what cannot be undone. */
  phrase?: string | undefined;
  /** While its promise runs, the button shows that. `false`, or a failure, keeps the dialog open. */
  onConfirm: () => unknown;
  open?: boolean | undefined;
  defaultOpen?: boolean | undefined;
  onOpenChange?: ((open: boolean) => void) | undefined;
  labels?: { cancel?: string | undefined; phrase?: ((phrase: string) => Renderable) | undefined } | undefined;
  /** What opens it: a `ConfirmDialog.Trigger`. Leave it out when you own `open`. */
  children?: Renderable;
};

function ConfirmDialogBase(props: ConfirmDialogProps): Renderable {
  const id = createUniqueId();
  const [typed, setTyped] = signal('');
  // The confirmation at work. Closing forgets it, so that its end does not close a later question.
  const [work, setWork] = signal<object | undefined>(undefined);
  let input: HTMLInputElement | undefined;
  const [open, setOpen] = createControllable({
    value: () => props.open,
    defaultValue: props.defaultOpen ?? false,
    onChange: (next) => props.onOpenChange?.(next),
  });
  const change = (next: boolean) => {
    setWork(undefined);
    setTyped('');
    setOpen(next);
  };
  const ready = () => !props.phrase || typed().trim() === props.phrase;
  const confirm = async (event: Event) => {
    event.preventDefault();
    // It bubbles through the component tree: a form around this dialog is not the one submitted.
    event.stopPropagation();
    if (untrack(work) || !untrack(ready)) return;
    const mine = {};
    setWork(mine);
    let done = false;
    try {
      done = (await props.onConfirm()) !== false;
    } finally {
      if (untrack(work) === mine) {
        if (done) change(false);
        else setWork(undefined);
      }
    }
  };
  return (
    <AlertDialog.Root
      open={open()}
      onOpenChange={change}
      onOpenAutoFocus={(event) => {
        if (!props.phrase) return;
        event.preventDefault();
        input?.focus();
      }}
    >
      {props.children}
      <AlertDialog.Content>
        <AlertDialog.Title>{props.title}</AlertDialog.Title>
        <AlertDialog.Description>{props.description}</AlertDialog.Description>
        <form class={look.form} onSubmit={confirm}>
          <Show when={props.phrase}>
            <div class={look.phrase}>
              <Label for={id} class={look.phraseLabel}>
                {props.labels?.phrase?.(props.phrase as string) ?? (
                  <>
                    Type <b>{props.phrase}</b> to confirm.
                  </>
                )}
              </Label>
              <Input
                id={id}
                autocomplete="off"
                autocapitalize="off"
                spellcheck="false"
                onInput={(event) => setTyped((event.currentTarget as HTMLInputElement).value)}
                ref={(el: HTMLInputElement) => {
                  input = el;
                }}
              />
            </div>
          </Show>
          <AlertDialog.Footer>
            <AlertDialog.Cancel as={Button}>{props.labels?.cancel ?? 'Cancel'}</AlertDialog.Cancel>
            <Button type="submit" variant={props.variant ?? 'danger'} loading={Boolean(work())} disabled={!ready()}>
              {props.action}
            </Button>
          </AlertDialog.Footer>
        </form>
      </AlertDialog.Content>
    </AlertDialog.Root>
  );
}

/** "Are you sure?", in one component. It closes when `onConfirm` is done. */
export const ConfirmDialog = /* @__PURE__ */ Object.assign(ConfirmDialogBase, { Trigger: AlertDialog.Trigger });
