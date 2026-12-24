import { box, off, typed } from '../internal/control.js';
import { styled } from '../internal/styled.js';

/** Several lines of text. It grows with its text where the browser can do that. */
export const Textarea = /* @__PURE__ */ styled(
  'textarea',
  `${box} ${typed} ${off} block min-h-24 resize-y field-sizing-content px-3 py-2`,
);
