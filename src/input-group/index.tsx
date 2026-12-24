import { bx } from '@brishstack/css/merge';
import { type Renderable, splitProps } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { box, typed } from '../internal/control.js';
import { styled } from '../internal/styled.js';

function Root(props: PartProps<'div'>): Renderable {
  const [own, rest] = splitProps(props, ['class', 'onMouseDown']);
  // It looks like one field, so a press on its text or its edge is a press on the field.
  const onMouseDown = (event: MouseEvent) => {
    (own.onMouseDown as ((event: MouseEvent) => void) | undefined)?.(event);
    if (event.defaultPrevented || (event.target as Element).closest('input, button, a, select, textarea')) return;
    event.preventDefault();
    (event.currentTarget as Element).querySelector('input')?.focus();
  };
  return (
    // biome-ignore lint/a11y/noStaticElementInteractions: a larger target for the pointer; the input is the control.
    <div
      {...rest}
      onMouseDown={onMouseDown}
      class={bx(
        box,
        'flex cursor-text items-center gap-2 px-3 has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-ring has-[input:disabled]:opacity-50 has-[input[aria-invalid=true]]:border-danger has-[input[aria-invalid=true]]:inset-ring has-[input[aria-invalid=true]]:inset-ring-danger',
        own.class,
      )}
    />
  );
}

/** A field with something before or after the text: a unit, an icon, a button. */
export const InputGroup = {
  Root,
  Input: /* @__PURE__ */ styled(
    'input',
    `${typed} min-w-0 flex-1 self-stretch border-0 bg-transparent p-0 outline-none disabled:cursor-not-allowed`,
  ),
  Addon: /* @__PURE__ */ styled(
    'span',
    'flex shrink-0 items-center text-sm text-quiet [&_svg]:size-4.5 [&_svg]:shrink-0',
  ),
};
