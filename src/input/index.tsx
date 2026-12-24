import { box, off, typed } from '../internal/control.js';
import { styled } from '../internal/styled.js';

/** One line of text. Name it with a `Label`, or put it in a `FormField`. */
export const Input = /* @__PURE__ */ styled('input', `${box} ${typed} ${off} px-3 py-1`);
