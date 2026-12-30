import { bx } from '@brishstack/css/merge';
import { onMount, type Renderable, signal, splitProps } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { styled } from '../internal/styled.js';
import * as look from '../../../components/table/look.js';

/** The table in its frame, which scrolls sideways. `class` is for the frame; other props go to the table. */
function Root(props: PartProps<'table'>): Renderable {
  const [own, rest] = splitProps(props, ['class']);
  const [scrolls, setScrolls] = signal(false);
  let frame: HTMLDivElement | undefined;
  let table: HTMLTableElement | undefined;
  onMount(() => {
    if (!frame || !table) return;
    const box = frame;
    const observer = new ResizeObserver(() => setScrolls(box.scrollWidth > box.clientWidth));
    observer.observe(box);
    observer.observe(table);
    return () => observer.disconnect();
  });
  return (
    <div
      ref={(el: HTMLDivElement) => {
        frame = el;
      }}
      // Only a frame that scrolls is a stop on the way, to scroll it by keyboard.
      tabindex={scrolls() ? 0 : undefined}
      class={bx(look.root, own.class)}
    >
      <table
        {...rest}
        ref={(el: HTMLTableElement) => {
          table = el;
        }}
        class={look.table}
      />
    </div>
  );
}

const HeadCell = /* @__PURE__ */ styled('th', look.headCell);

/** Rows and columns. Numbers go to the end: `class="text-end"`, on the head too. */
export const Table = {
  Root,
  Caption: /* @__PURE__ */ styled('caption', look.caption),
  Header: /* @__PURE__ */ styled('thead', ''),
  Body: /* @__PURE__ */ styled('tbody', look.body),
  Footer: /* @__PURE__ */ styled('tfoot', look.footer),
  /** `data-selected` marks a row that is chosen. */
  Row: /* @__PURE__ */ styled('tr', look.row),
  Head: (props: PartProps<'th'>): Renderable => <HeadCell scope="col" {...props} />,
  Cell: /* @__PURE__ */ styled('td', look.cell),
};
