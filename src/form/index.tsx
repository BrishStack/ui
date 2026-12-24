import { styled } from '../internal/styled.js';

/** The layout of a form. `Root` is a plain `<form>`, so submitting and checking work as always. */
export const Form = {
  Root: /* @__PURE__ */ styled('form', 'grid w-full min-w-0 grid-cols-1 gap-4'),
  /** Fields side by side, and under each other where there is no room. */
  Row: /* @__PURE__ */ styled('div', 'grid grid-cols-[repeat(auto-fit,minmax(min(100%,12rem),1fr))] gap-3.5'),
  Actions: /* @__PURE__ */ styled('div', 'flex flex-wrap items-center justify-end gap-2.5'),
};
