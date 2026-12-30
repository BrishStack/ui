import { styled } from '../internal/styled.js';
import * as look from '../../../components/empty-state/look.js';

/** What to show where there is nothing yet: say why, and offer the first step. */
export const EmptyState = {
  Root: /* @__PURE__ */ styled('div', look.root),
  Title: /* @__PURE__ */ styled('h3', look.title),
  Description: /* @__PURE__ */ styled('p', look.description),
  Actions: /* @__PURE__ */ styled('div', look.actions),
};
