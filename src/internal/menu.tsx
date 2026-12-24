import { bx } from '@brishstack/css/merge';
import { CheckIcon, ChevronRightIcon } from '@brishstack/icons/jsx';
import { type Renderable, splitProps } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { DropdownMenu as Primitive } from '@brishstack/primitives/dropdown-menu';
import { Kbd } from '../kbd/index.js';
import { useThemeScope } from '../theme-scope/index.js';
import { fade, list } from './pointing.js';
import { check, chosen, focused, row } from './row.js';

// Dropdown menus, context menus and menubars have the same parts, in `primitives` too.

export function MenuContent(props: PartProps<'div'>): Renderable {
  const scope = useThemeScope();
  return (
    <Primitive.Content {...props} class={bx(list, fade, 'max-h-[calc(100dvh-1rem)] min-w-44', scope(), props.class)} />
  );
}

type ItemProps = Parameters<typeof Primitive.Item>[0];

export function MenuItem(props: ItemProps & { variant?: 'danger' | undefined }): Renderable {
  const [own, rest] = splitProps(props, ['class', 'variant']);
  return (
    <Primitive.Item {...rest} class={bx(row, focused, own.variant === 'danger' && 'text-danger-text', own.class)} />
  );
}

export function MenuCheckboxItem(props: Parameters<typeof Primitive.CheckboxItem>[0]): Renderable {
  const [own, rest] = splitProps(props, ['class', 'children']);
  return (
    <Primitive.CheckboxItem {...rest} class={bx(row, focused, chosen, own.class)}>
      {own.children}
      <CheckIcon class={check} />
    </Primitive.CheckboxItem>
  );
}

export function MenuRadioItem(props: Parameters<typeof Primitive.RadioItem>[0]): Renderable {
  const [own, rest] = splitProps(props, ['class', 'children']);
  return (
    <Primitive.RadioItem {...rest} class={bx(row, focused, chosen, own.class)}>
      {own.children}
      <CheckIcon class={check} />
    </Primitive.RadioItem>
  );
}

export function MenuSubTrigger(props: Parameters<typeof Primitive.SubTrigger>[0]): Renderable {
  const [own, rest] = splitProps(props, ['class', 'children']);
  return (
    <Primitive.SubTrigger {...rest} class={bx(row, focused, 'data-[state=open]:bg-soft', own.class)}>
      {own.children}
      <ChevronRightIcon class="ms-auto text-quiet rtl:-scale-x-100" />
    </Primitive.SubTrigger>
  );
}

// Functions, not aliases: the published types cannot name the private file these come from.
export function MenuRadioGroup(props: Parameters<typeof Primitive.RadioGroup>[0]): Renderable {
  return <Primitive.RadioGroup {...props} />;
}

export function MenuGroup(props: PartProps<'div'>): Renderable {
  return <Primitive.Group {...props} />;
}

export function MenuSub(props: { children?: Renderable }): Renderable {
  return <Primitive.Sub {...props} />;
}

export function MenuLabel(props: PartProps<'div'>): Renderable {
  return <Primitive.Label {...props} class={bx('px-2.5 pt-2 pb-1 text-xs font-semibold text-quiet', props.class)} />;
}

export function MenuSeparator(props: PartProps<'div'>): Renderable {
  return <Primitive.Separator {...props} class={bx('mx-2 my-1.25 border-t border-line', props.class)} />;
}

/** The key that does the same. It only shows it: listening for the key is up to you. */
export function MenuShortcut(props: PartProps<'kbd'>): Renderable {
  return <Kbd {...props} class={bx('ms-auto', props.class)} />;
}
