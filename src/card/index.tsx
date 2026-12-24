import { styled } from '../internal/styled.js';

/** A box around one subject. `Title` is an `h3`: choose the level that fits the page with `as="h2"`. */
export const Card = {
  // Not `overflow: hidden`, which would cut off the focus outline of what is inside.
  Root: /* @__PURE__ */ styled('div', 'card min-w-0 gap-3 overflow-visible p-4.5 text-sm text-ink shadow-none'),
  Title: /* @__PURE__ */ styled('h3', 'font-heading text-base leading-snug font-semibold'),
  Description: /* @__PURE__ */ styled('p', 'text-quiet'),
  Footer: /* @__PURE__ */ styled('div', 'mt-1 flex flex-wrap items-center gap-2.5'),
};
