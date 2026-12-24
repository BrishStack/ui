import { type VariantProps, variants } from '@brishstack/css/merge';
import { type Renderable, splitProps } from '@brishstack/js';
import { Dialog } from '../dialog/index.js';
import { Window, type WindowProps } from '../internal/window.js';

const looks = {
  side: {
    start:
      'inset-y-0 start-0 w-96 max-w-[calc(100%-3rem)] rounded-e-panel border-y-0 border-s-0 [--ui-from:-100%_0] rtl:[--ui-from:100%_0]',
    end: 'inset-y-0 end-0 w-96 max-w-[calc(100%-3rem)] rounded-s-panel border-y-0 border-e-0 [--ui-from:100%_0] rtl:[--ui-from:-100%_0]',
    top: 'inset-x-0 top-0 max-h-[calc(100dvh-3rem)] rounded-b-panel border-x-0 border-t-0 [--ui-from:0_-100%]',
    bottom: 'inset-x-0 bottom-0 max-h-[calc(100dvh-3rem)] rounded-t-panel border-x-0 border-b-0 [--ui-from:0_100%]',
  },
};
const contentClass = variants({
  base: 'data-[state=closed]:animate-[ui-slide-out_160ms_ease-in] data-[state=open]:animate-[ui-slide-in_220ms_ease-out]',
  variants: looks,
  defaultVariants: { side: 'end' },
});

export type SheetContentProps = WindowProps & Omit<VariantProps<typeof looks>, 'class' | 'className'>;

/** The panel, against one side of the screen: `start`, `end`, `top` or `bottom`. */
function Content(props: SheetContentProps): Renderable {
  const [own, rest] = splitProps(props, ['side', 'class']);
  return <Window {...rest} class={contentClass({ side: own.side, class: own.class })} />;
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
