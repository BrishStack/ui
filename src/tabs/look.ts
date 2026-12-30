export const root =
  'grid w-full min-w-0 grid-cols-1 gap-3 data-[orientation=vertical]:grid-cols-[auto_1fr] data-[orientation=vertical]:gap-5';

export const list =
  'flex min-w-0 gap-1 overflow-x-auto border-b border-line data-[orientation=vertical]:flex-col data-[orientation=vertical]:border-e data-[orientation=vertical]:border-b-0';

export const trigger =
  'inline-flex min-h-9 shrink-0 cursor-pointer items-center gap-2 rounded-t-control border-b-2 border-transparent px-3.25 text-sm font-[550] text-quiet outline-none hover:text-ink focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 data-[state=active]:rounded-es-control data-[state=active]:rounded-ee-corner data-[state=active]:border-primary data-[state=active]:bg-soft data-[state=active]:text-primary-text [&_svg]:size-4.5';

export const content =
  'min-w-0 rounded-corner text-sm outline-offset-4 focus-visible:outline-2 focus-visible:outline-ring';
