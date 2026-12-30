export const tool =
  'inline-flex h-8 min-w-8.5 cursor-pointer items-center justify-center gap-2 rounded-[max(0px,calc(var(--radius-control)-3px))] px-2 font-[550] text-ink outline-none hover:bg-soft focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-pressed:rounded-ee-[min(max(0px,calc(var(--radius-control)-3px)),var(--radius-corner))] aria-pressed:bg-soft aria-pressed:text-primary-text aria-pressed:inset-ring aria-pressed:inset-ring-edge [&_svg]:size-4.5 [&_svg]:shrink-0';

export const root =
  'inline-flex max-w-full flex-wrap gap-0.5 rounded-control border border-line bg-surface p-0.75 text-sm text-ink aria-[orientation=vertical]:flex-col';

export const separator =
  'mx-0.75 my-1 w-px bg-line data-[orientation=horizontal]:mx-1 data-[orientation=horizontal]:my-0.75 data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-auto';
