export const thumb =
  'relative w-full cursor-pointer outline-none aria-disabled:cursor-not-allowed aria-disabled:opacity-50 after:absolute after:start-(--bs-color-x) after:-ms-2.25 after:size-4.5 after:rounded-full after:border-3 after:border-white after:shadow-[0_0_0_1px_rgb(0_0_0/0.55)] focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-ring';

export const root = 'grid w-full max-w-74 min-w-0 grid-cols-1 gap-3 text-sm text-ink';

export const area = `${thumb} h-28 rounded-control bg-[linear-gradient(to_top,#000,transparent),linear-gradient(to_right,#fff,hsl(var(--bs-color-hue)_100%_50%))] after:top-(--bs-color-y) after:-mt-2.25 rtl:bg-[linear-gradient(to_top,#000,transparent),linear-gradient(to_left,#fff,hsl(var(--bs-color-hue)_100%_50%))]`;

export const hue = `${thumb} h-3 rounded-full bg-[linear-gradient(to_right,red,#ff0,#0f0,#0ff,#00f,#f0f,red)] after:-top-0.75 rtl:bg-[linear-gradient(to_left,red,#ff0,#0f0,#0ff,#00f,#f0f,red)]`;

export const fields = 'flex items-center gap-2';

export const swatch = 'size-(--ui-control) shrink-0 rounded-control inset-ring inset-ring-edge';

export const input = 'uppercase';
