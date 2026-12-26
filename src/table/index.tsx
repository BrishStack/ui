import { bx } from '@brishstack/css/merge';
import { onMount, type Renderable, signal, splitProps } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { styled } from '../internal/styled.js';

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
      class={bx(
        // `relative` keeps what is out of the flow, such as words for screen readers only, inside it.
        'relative w-full min-w-0 overflow-x-auto rounded-panel border border-line bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
        own.class,
      )}
    >
      <table
        {...rest}
        ref={(el: HTMLTableElement) => {
          table = el;
        }}
        class="w-full border-collapse text-sm text-ink tabular-nums"
      />
    </div>
  );
}

// The background is a layer that runs 1px into the next cell: side by side, browsers leave a hairline.
const HeadCell = /* @__PURE__ */ styled(
  'th',
  'relative isolate bg-soft px-4 py-2.5 text-start text-[0.8125rem] font-[550] whitespace-nowrap text-quiet before:absolute before:inset-0 before:-z-1 before:bg-inherit not-last:before:-end-px',
);

/** Rows and columns. Numbers go to the end: `class="text-end"`, on the head too. */
export const Table = {
  Root,
  Caption: /* @__PURE__ */ styled('caption', 'caption-bottom px-4 py-2.5 text-start text-[0.8125rem] text-quiet'),
  Header: /* @__PURE__ */ styled('thead', ''),
  Body: /* @__PURE__ */ styled('tbody', '[&>tr]:not-first:border-t'),
  Footer: /* @__PURE__ */ styled('tfoot', 'border-t border-line font-semibold'),
  /** `data-selected` marks a row that is chosen. */
  Row: /* @__PURE__ */ styled('tr', 'border-line data-selected:bg-soft'),
  Head: (props: PartProps<'th'>): Renderable => <HeadCell scope="col" {...props} />,
  Cell: /* @__PURE__ */ styled('td', 'px-4 py-2.5'),
};
