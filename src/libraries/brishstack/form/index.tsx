import { styled } from '../internal/styled.js';
import * as look from '../../../components/form/look.js';

/** The layout of a form. `Root` is a plain `<form>`, so submitting and checking work as always. */
export const Form = {
  Root: /* @__PURE__ */ styled('form', look.root),
  /** Fields side by side, and under each other where there is no room. */
  Row: /* @__PURE__ */ styled('div', look.row),
  Actions: /* @__PURE__ */ styled('div', look.actions),
};
