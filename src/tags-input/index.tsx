import { bx } from '@brishstack/css/merge';
import { CloseIcon } from '@brishstack/icons/jsx';
import { type Renderable, splitProps } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { TagsInput as Primitive, type TagsInputRootProps } from '@brishstack/primitives/tags-input';
import { InputGroup } from '../input-group/index.js';
import { tag, tagRemove } from '../internal/tag.js';

const options = ['value', 'defaultValue', 'onValueChange', 'max', 'delimiter', 'disabled', 'name', 'required'] as const;

export type TagsInputProps = Omit<PartProps<'input'>, (typeof options)[number] | 'as' | 'render'> &
  Pick<TagsInputRootProps, (typeof options)[number]> & {
    labels?: { remove?: ((tag: string) => string) | undefined } | undefined;
  };

/** Short words typed one after another. `class` is for the box; other props go to the input. */
export function TagsInput(props: TagsInputProps): Renderable {
  const [tags, own, rest] = splitProps(props, options, ['labels', 'class']);
  return (
    <Primitive.Root
      {...tags}
      as={InputGroup.Root as never}
      labels={{ remove: (value) => own.labels?.remove?.(value) ?? `Remove ${value}` }}
      class={bx('flex-wrap gap-1.5 px-2 py-1 text-sm', own.class)}
    >
      <Primitive.List>
        {(value) => (
          <Primitive.Item value={value} class={tag}>
            <span class="min-w-0 truncate">{value}</span>
            <Primitive.Remove class={tagRemove}>
              <CloseIcon class="size-3.5" />
            </Primitive.Remove>
          </Primitive.Item>
        )}
      </Primitive.List>
      <Primitive.Input
        as={InputGroup.Input as never}
        autocomplete="off"
        aria-required={tags.required ? 'true' : undefined}
        {...rest}
        class="min-h-7 min-w-24 px-1"
      />
    </Primitive.Root>
  );
}
