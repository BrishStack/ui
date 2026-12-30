import { bx } from '@brishstack/css/merge';
import { CloseIcon } from '@brishstack/icons/jsx';
import { type Renderable, Show, splitProps } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { Dialog as Primitive } from '@brishstack/primitives/dialog';
import { buttonClass } from '../button/index.js';
import { useThemeScope } from '../theme-scope/index.js';
import * as look from '../../../internal/window-look.js';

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
      <Primitive.Overlay data-part="overlay" class={bx(look.overlay, scope())} />
      <Primitive.Content {...rest} class={bx(look.content, scope(), own.class)}>
        {own.children}
        <Show when={own.closeButton ?? true}>
          <Primitive.Close
            data-part="close"
            class={buttonClass({ variant: 'ghost', size: 'sm', class: look.close })}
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
