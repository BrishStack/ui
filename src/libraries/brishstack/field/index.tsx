import { bx } from '@brishstack/css/merge';
import { AlertCircleIcon } from '@brishstack/icons/jsx';
import { type Renderable, splitProps } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { type FieldRootProps, Field as Primitive } from '@brishstack/primitives/field';
import { Input } from '../input/index.js';
import type { Part } from '../internal/part.js';
import { Label as StyledLabel, type LabelProps } from '../label/index.js';
import * as look from '../../../components/field/look.js';

function Root(props: FieldRootProps): Renderable {
  return <Primitive.Root {...props} class={bx(look.root, props.class)} />;
}

function Label(props: LabelProps): Renderable {
  return <Primitive.Label {...props} as={StyledLabel} />;
}

function Control(props: PartProps<'input'>): Renderable {
  return <Primitive.Control as={Input} {...props} />;
}

function Description(props: PartProps<'p'>): Renderable {
  return <Primitive.Description {...props} class={bx(look.description, props.class)} />;
}

function FieldError(props: PartProps<'p'>): Renderable {
  const [own, rest] = splitProps(props, ['class', 'children']);
  return (
    <Primitive.Error {...rest} class={bx(look.error, own.class)}>
      <AlertCircleIcon class={look.errorIcon} />
      <span>{own.children}</span>
    </Primitive.Error>
  );
}

/**
 * A control with its label, description and error, wired up for screen readers. `Control` is an
 * `Input`; name another with `as`, such as `as={Textarea}`. `FormField` is the short form.
 */
export const Field = { Root, Label, Control: Control as Part<'input'>, Description, Error: FieldError };
export type { FieldRootProps };
