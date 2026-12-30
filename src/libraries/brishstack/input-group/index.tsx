import { bx } from '@brishstack/css/merge';
import { type Renderable, splitProps } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { styled } from '../internal/styled.js';
import * as look from '../../../components/input-group/look.js';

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
    <div {...rest} onMouseDown={onMouseDown} class={bx(look.root, own.class)} />
  );
}

/** A field with something before or after the text: a unit, an icon, a button. */
export const InputGroup = {
  Root,
  Input: /* @__PURE__ */ styled('input', look.input),
  Addon: /* @__PURE__ */ styled('span', look.addon),
};
