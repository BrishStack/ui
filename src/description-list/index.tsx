import { styled } from '../internal/styled.js';

/** Names with their values, such as the details of an order. */
export const DescriptionList = {
  Root: /* @__PURE__ */ styled(
    'dl',
    'grid w-full min-w-0 grid-cols-[minmax(0,auto)_minmax(0,1fr)] gap-x-6 gap-y-2.5 text-sm text-ink',
  ),
  Term: /* @__PURE__ */ styled('dt', 'text-quiet'),
  Details: /* @__PURE__ */ styled('dd', 'font-[550] wrap-anywhere'),
};
