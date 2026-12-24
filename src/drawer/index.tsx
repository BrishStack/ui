import { bx } from '@brishstack/css/merge';
import { type Renderable, splitProps } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { mergeRefs } from '@brishstack/primitives/internal';
import { Dialog } from '../dialog/index.js';
import { Window } from '../internal/window.js';

/** The bar at the top: pull it down, or press it, to close. */
function Handle(props: { panel: () => HTMLElement | undefined }): Renderable {
  let from: number | undefined;
  let pulled = 0;
  const move = (event: PointerEvent) => {
    const panel = props.panel();
    if (from === undefined || !panel) return;
    pulled = Math.max(0, event.clientY - from);
    panel.style.translate = `0 ${pulled}px`;
  };
  const release = (event: PointerEvent) => {
    const panel = props.panel();
    if (from === undefined || !panel) return;
    from = undefined;
    panel.style.transition = '';
    if (event.type === 'pointerup' && pulled > panel.offsetHeight / 4) (event.currentTarget as HTMLElement).click();
    else panel.style.translate = '';
  };
  return (
    <Dialog.Close
      data-part="handle"
      class="group -mt-5 -mb-2 grid h-9 w-full shrink-0 cursor-grab touch-none place-items-center outline-none"
      onPointerDown={(event: PointerEvent) => {
        const panel = props.panel();
        if (event.button !== 0 || !panel) return;
        (event.currentTarget as Element).setPointerCapture(event.pointerId);
        from = event.clientY;
        pulled = 0;
        panel.style.transition = 'none';
      }}
      onPointerMove={move}
      onPointerUp={release}
      onPointerCancel={release}
      onClick={(event: MouseEvent) => {
        // The browser's click at the end of a short pull is not a press. A click from the keyboard has no detail.
        if (event.detail && pulled > 5) event.preventDefault();
      }}
      render={(p) => (
        <button {...p}>
          <span class="h-1 w-10 rounded-full bg-edge outline-offset-4 group-focus-visible:outline-2 group-focus-visible:outline-ring" />
        </button>
      )}
    />
  );
}

/** The panel at the bottom of the screen, with its handle. */
function Content(props: PartProps<'div'>): Renderable {
  const [own, rest] = splitProps(props, ['class', 'ref', 'children']);
  let panel: HTMLElement | undefined;
  return (
    <Window
      {...rest}
      closeButton={false}
      ref={mergeRefs<HTMLDivElement>(own.ref as never, (el) => {
        panel = el;
      })}
      class={bx(
        'inset-x-0 bottom-0 mx-auto max-h-[calc(100dvh-3rem)] max-w-lg rounded-t-panel border-b-0 pb-[max(1.25rem,env(safe-area-inset-bottom))] transition-[translate] duration-150 [--ui-from:0_100%] data-[state=closed]:animate-[ui-slide-out_160ms_ease-in] data-[state=open]:animate-[ui-slide-in_220ms_ease-out]',
        own.class,
      )}
    >
      <Handle panel={() => panel} />
      {own.children}
    </Window>
  );
}

/** A dialog that comes up from the bottom, near the thumb. Its other parts are a Dialog's. */
export const Drawer = {
  Root: Dialog.Root,
  Trigger: Dialog.Trigger,
  Content,
  Title: Dialog.Title,
  Description: Dialog.Description,
  Body: Dialog.Body,
  Footer: Dialog.Footer,
  Close: Dialog.Close,
};
