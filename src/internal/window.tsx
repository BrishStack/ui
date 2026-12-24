import { bx } from '@brishstack/css/merge';
import { CloseIcon } from '@brishstack/icons/jsx';
import { type Renderable, Show, splitProps } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { Dialog as Primitive } from '@brishstack/primitives/dialog';
import { buttonClass } from '../button/index.js';
import { useThemeScope } from '../theme-scope/index.js';

export type WindowProps = PartProps<'div'> & {
  /** The cross in the corner. Leave it out only when there is another way to close. Default: yes. */
  closeButton?: boolean | undefined;
};

/** What Dialog, AlertDialog, Sheet and Drawer have in common: the backdrop, the surface and the cross. */
export function Window(props: WindowProps): Renderable {
  const scope = useThemeScope();
  const [own, rest] = splitProps(props, ['class', 'closeButton', 'children']);
  return (
    <>
      <Primitive.Overlay
        data-part="overlay"
        class={bx(
          'fixed inset-0 z-50 bg-black/45 data-[state=closed]:animate-[ui-fade-out_120ms_ease-in] data-[state=open]:animate-[ui-fade-in_160ms_ease-out] motion-reduce:animate-none!',
          scope(),
        )}
      />
      <Primitive.Content
        {...rest}
        class={bx(
          'fixed z-50 flex flex-col gap-4 overflow-y-auto border border-line bg-surface p-5 text-sm text-ink shadow-2xl outline-none motion-reduce:animate-none!',
          scope(),
          own.class,
        )}
      >
        {own.children}
        <Show when={own.closeButton ?? true}>
          <Primitive.Close
            data-part="close"
            class={buttonClass({ variant: 'ghost', size: 'sm', class: 'absolute end-3 top-3 size-8 min-h-0 p-0' })}
            render={(p) => (
              <button {...p}>
                <CloseIcon />
              </button>
            )}
          />
        </Show>
      </Primitive.Content>
    </>
  );
}
