import { styled } from '../internal/styled.js';
import * as look from '../../../components/description-list/look.js';

/** Names with their values, such as the details of an order. */
export const DescriptionList = {
  Root: /* @__PURE__ */ styled('dl', look.root),
  Term: /* @__PURE__ */ styled('dt', look.term),
  Details: /* @__PURE__ */ styled('dd', look.details),
};
