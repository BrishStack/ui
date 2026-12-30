import { bx } from '@brishstack/css/merge';
import { CheckIcon, ChevronsUpDownIcon } from '@brishstack/icons/jsx';
import { mergeProps, type Renderable, splitProps } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { Select as Primitive, type SelectRootProps } from '@brishstack/primitives/select';
import { check } from '../../../internal/row.js';
import { useThemeScope } from '../theme-scope/index.js';
import * as look from '../../../components/select/look.js';

function Root(props: SelectRootProps): Renderable {
  return <Primitive.Root {...mergeProps({ offset: 6 }, props)} />;
}

/** The button. Without children it shows the chosen option's text, or `placeholder`. */
function Trigger(props: PartProps<'button'> & { placeholder?: string | undefined }): Renderable {
  const [own, rest] = splitProps(props, ['class', 'placeholder', 'children']);
  return (
    <Primitive.Trigger {...rest} class={bx(look.trigger, own.class)}>
      {own.children ?? <Primitive.Value class={look.value} placeholder={own.placeholder} />}
      <ChevronsUpDownIcon class={look.icon} />
    </Primitive.Trigger>
  );
}

function Content(props: PartProps<'div'>): Renderable {
  const scope = useThemeScope();
  const [own, rest] = splitProps(props, ['class']);
  return <Primitive.Content {...rest} class={bx(look.content, scope(), own.class)} />;
}

function Item(props: PartProps<'div'> & { value: string; disabled?: boolean | undefined }): Renderable {
  const [own, rest] = splitProps(props, ['class', 'children']);
  return (
    <Primitive.Item {...rest} class={bx(look.item, own.class)}>
      <span class={look.itemText}>{own.children}</span>
      <CheckIcon class={check} />
    </Primitive.Item>
  );
}

/** A button that opens a list to choose one value from. Name `Trigger` with a label or `aria-label`. */
export const Select = { Root, Trigger, Value: Primitive.Value, Content, Item };
export type { SelectRootProps };
