import { type Renderable, Show, splitProps } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { Field } from '../field/index.js';
import type { Part } from '../internal/part.js';

export type FormFieldOwnProps = {
  label: Renderable;
  /** A quiet word after the label, such as `optional`. */
  hint?: Renderable;
  /** Help that is always there. */
  description?: Renderable;
  /** What is wrong and how to fix it. While it is set, the field is marked as invalid. */
  error?: Renderable;
  /** For the whole field; other props, such as `id`, go to the control. */
  class?: string | undefined;
};

function FormFieldBase(props: PartProps<'input'> & FormFieldOwnProps): Renderable {
  const [own, rest] = splitProps(props, [
    'label',
    'hint',
    'description',
    'error',
    'class',
    'required',
    'disabled',
    'id',
  ]);
  const Control = Field.Control as (props: Record<string, unknown>) => Renderable;
  return (
    <Field.Root
      invalid={Boolean(own.error)}
      required={Boolean(own.required)}
      disabled={Boolean(own.disabled)}
      controlId={own.id == null ? undefined : String(own.id)}
      class={own.class}
    >
      <Field.Label hint={own.hint}>{own.label}</Field.Label>
      <Control {...rest} />
      <Show when={own.description}>
        <Field.Description>{own.description}</Field.Description>
      </Show>
      <Field.Error>{own.error}</Field.Error>
    </Field.Root>
  );
}

/** A whole field in one line: `<FormField label="Email" type="email" error={error()} />`. */
export const FormField = FormFieldBase as Part<'input', FormFieldOwnProps>;
