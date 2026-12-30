import { bx } from '@brishstack/css/merge';
import { type Renderable, splitProps } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { mergeRefs } from '@brishstack/primitives/internal';
import { Dialog } from '../dialog/index.js';
import { Window } from '../internal/window.js';
import * as look from '../../../components/drawer/look.js';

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
      class={look.handle}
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
          <span class={look.handleBar} />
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
      class={bx(look.content, own.class)}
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
