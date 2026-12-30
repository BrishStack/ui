import { styled } from '../internal/styled.js';
import * as look from '../../../components/card/look.js';

/** A box around one subject. `Title` is an `h3`: choose the level that fits the page with `as="h2"`. */
export const Card = {
  // Not `overflow: hidden`, which would cut off the focus outline of what is inside.
  Root: /* @__PURE__ */ styled('div', look.root),
  Title: /* @__PURE__ */ styled('h3', look.title),
  Description: /* @__PURE__ */ styled('p', look.description),
  Footer: /* @__PURE__ */ styled('div', look.footer),
};
