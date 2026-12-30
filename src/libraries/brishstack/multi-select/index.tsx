import { bx } from '@brishstack/css/merge';
import { ChevronsUpDownIcon, CloseIcon } from '@brishstack/icons/jsx';
import { For, type Renderable, Show, splitProps, untrack } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { createControllable, FormValue, mergeRefs } from '@brishstack/primitives/internal';
import { Popover as Primitive } from '@brishstack/primitives/popover';
import { VisuallyHidden } from '@brishstack/primitives/visually-hidden';
import { fade, list } from '../../../internal/pointing.js';
import { tag } from '../../../internal/tag.js';
import { Listbox } from '../listbox/index.js';
import { useThemeScope } from '../theme-scope/index.js';
import * as look from '../../../components/multi-select/look.js';

export type MultiSelectOption = { value: string; label: string; disabled?: boolean | undefined };
export type MultiSelectProps = Omit<PartProps<'button'>, 'value' | 'children' | 'as' | 'render'> & {
  options: MultiSelectOption[];
  value?: string[] | undefined;
  defaultValue?: string[] | undefined;
  onValueChange?: ((value: string[]) => void) | undefined;
  placeholder?: string | undefined;
  /** For a form: one entry for each chosen value. */
  name?: string | undefined;
  /** A form is not submitted while nothing is chosen. */
  required?: boolean | undefined;
  labels?: { remove?: ((label: string) => string) | undefined } | undefined;
};

/** Chooses several from a list, and shows them as tags. `class` is for the box; other props go to its button. */
export function MultiSelect(props: MultiSelectProps): Renderable {
  const scope = useThemeScope();
  const [own, rest] = splitProps(props, [
    'options',
    'value',
    'defaultValue',
    'onValueChange',
    'placeholder',
    'name',
    'required',
    'labels',
    'class',
    'disabled',
    'onKeyDown',
    'ref',
  ]);
  let trigger: HTMLButtonElement | undefined;
  const [values, setValues] = createControllable<string[]>({
    value: () => own.value,
    defaultValue: own.defaultValue ?? [],
    onChange: (next) => own.onValueChange?.(next),
  });
  const off = () => Boolean(own.disabled);
  const label = (value: string) => own.options.find((option) => option.value === value)?.label ?? value;
  /** The name of the field, for its panel and list too. */
  const name = () => props['aria-label'] ?? trigger?.labels?.[0]?.textContent ?? own.placeholder ?? 'Options';
  const remove = (value: string) => {
    setValues(untrack(values).filter((other) => other !== value));
    // The tag has left the page with its button, so the focus goes to what stays.
    trigger?.focus();
  };
  return (
    <Primitive.Root offset={6} placement="bottom-start">
      <Primitive.Anchor data-part="multi-select" class={bx(look.root, own.class)}>
        <For each={values()}>
          {(value) => (
            <span class={tag}>
              <span class={look.tagText}>{label(value)}</span>
              <button
                type="button"
                aria-label={own.labels?.remove?.(label(value)) ?? `Remove ${label(value)}`}
                disabled={off()}
                onClick={() => remove(value)}
                class={look.remove}
              >
                <CloseIcon class={look.removeIcon} />
              </button>
            </span>
          )}
        </For>
        <Primitive.Trigger
          {...rest}
          ref={mergeRefs<HTMLButtonElement>(own.ref as never, (el) => {
            trigger = el;
          })}
          role="combobox"
          aria-required={own.required ? 'true' : undefined}
          disabled={off()}
          class={look.trigger}
          onKeyDown={(event: KeyboardEvent) => {
            (own.onKeyDown as ((event: KeyboardEvent) => void) | undefined)?.(event);
            if (event.key !== 'ArrowDown' || event.defaultPrevented) return;
            event.preventDefault();
            (event.currentTarget as HTMLElement).click();
          }}
        >
          <Show when={values().length} fallback={<span class={look.placeholder}>{own.placeholder}</span>}>
            {/* The tags are outside the button: this is its value for screen readers. */}
            <VisuallyHidden>{values().map(label).join(', ')}</VisuallyHidden>
          </Show>
        </Primitive.Trigger>
        <ChevronsUpDownIcon class={look.icon} />
        <Show when={own.name !== undefined}>
          <For each={values()}>{(value) => <input type="hidden" name={own.name} value={value} disabled={off()} />}</For>
          <Show when={own.required && !values().length}>
            <FormValue name={own.name as string} value="" required disabled={off()} />
          </Show>
        </Show>
      </Primitive.Anchor>
      <Primitive.Content aria-label={name()} class={bx(list, fade, scope())}>
        <Listbox.Root
          type="multiple"
          aria-label={name()}
          value={values()}
          onValueChange={setValues as (value: never) => void}
          class={look.options}
        >
          <For each={own.options}>
            {(option) => (
              <Listbox.Item value={option.value} disabled={option.disabled}>
                {option.label}
              </Listbox.Item>
            )}
          </For>
        </Listbox.Root>
      </Primitive.Content>
    </Primitive.Root>
  );
}
