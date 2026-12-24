/** The box of everything you type or choose in: Input, Select, InputGroup and the rest share it. */
export const box =
  'min-h-(--ui-control) w-full min-w-0 rounded-control rounded-ee-corner border border-edge bg-surface text-ink outline-offset-2 focus-visible:outline-2 focus-visible:outline-ring aria-invalid:border-danger aria-invalid:inset-ring aria-invalid:inset-ring-danger';

/** Text you type is 16px on a phone: below that, Safari zooms the page in when the field gets the focus. */
export const typed = 'text-base sm:text-sm placeholder:text-quiet placeholder:opacity-100';

export const off = 'disabled:cursor-not-allowed disabled:opacity-50';

/** A control with its text beside it. */
export const choice =
  'inline-flex items-center gap-2.5 text-sm has-disabled:cursor-not-allowed has-disabled:opacity-50';
