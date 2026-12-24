import { styled } from '../internal/styled.js';

/** What to show where there is nothing yet: say why, and offer the first step. */
export const EmptyState = {
  Root: /* @__PURE__ */ styled(
    'div',
    'grid w-full min-w-0 grid-cols-1 justify-items-center gap-1.75 px-4 py-8 text-center text-sm text-ink [&>svg]:size-8',
  ),
  Title: /* @__PURE__ */ styled('h3', 'font-heading text-base font-semibold'),
  Description: /* @__PURE__ */ styled('p', 'max-w-prose text-quiet'),
  Actions: /* @__PURE__ */ styled('div', 'mt-1.5 flex flex-wrap justify-center gap-2.5'),
};
