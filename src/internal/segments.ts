/** Choices in one soft bar: the chosen one is raised, and points. */
export const segments =
  'inline-flex max-w-full gap-0.5 overflow-x-auto rounded-control bg-soft p-0.75 text-sm data-[orientation=vertical]:flex-col';

export const segment =
  'inline-flex min-h-8 min-w-8.5 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-[max(0px,calc(var(--radius-control)-3px))] border border-transparent bg-transparent px-2 font-[550] text-quiet -outline-offset-2 hover:text-ink focus-visible:outline-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:rounded-ee-[min(max(0px,calc(var(--radius-control)-3px)),var(--radius-corner))] data-[state=checked]:border-edge data-[state=checked]:bg-surface data-[state=checked]:text-ink data-[state=on]:rounded-ee-[min(max(0px,calc(var(--radius-control)-3px)),var(--radius-corner))] data-[state=on]:border-edge data-[state=on]:bg-surface data-[state=on]:text-ink [&_svg]:size-4.5 [&_svg]:shrink-0';
