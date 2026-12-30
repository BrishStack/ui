import { box } from '../../internal/control.js';
import { tagRemove } from '../../internal/tag.js';

export const root = `${box} relative flex flex-wrap items-center gap-1.5 py-1 ps-2 pe-9 text-sm has-[[role=combobox]:focus-visible]:outline-2 has-[[role=combobox]:focus-visible]:outline-ring has-[[role=combobox]:disabled]:opacity-50 has-[[aria-invalid=true]]:border-danger has-[[aria-invalid=true]]:inset-ring has-[[aria-invalid=true]]:inset-ring-danger`;

export const tagText = 'min-w-0 truncate';

// Above the button that fills the box.
export const remove = `relative z-1 ${tagRemove}`;

export const removeIcon = 'size-3.5';

// A press anywhere in the box opens the list.
export const trigger =
  'min-h-7 min-w-8 flex-1 cursor-default text-start outline-none after:absolute after:inset-0 disabled:cursor-not-allowed';

export const placeholder = 'px-1 text-quiet';

export const icon = 'pointer-events-none absolute end-3 top-1/2 size-4.5 -translate-y-1/2 text-quiet';

export const options = 'max-h-72 rounded-none border-0 bg-transparent p-0';
