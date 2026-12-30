import { box, around, typed } from '../../internal/control.js';

export const step =
  'grid w-(--ui-control) shrink-0 cursor-pointer place-items-center outline-none hover:bg-soft focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-40 [&_svg]:size-4.5';

export const root = `${box} ${around} flex w-40 max-w-full overflow-hidden text-sm`;

export const input = `${typed} min-w-0 flex-1 border-x border-line bg-transparent px-1 text-center tabular-nums outline-none disabled:cursor-not-allowed`;
