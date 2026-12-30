import type { VariantProps } from '@brishstack/css/merge';
import { UserIcon } from '@brishstack/icons/jsx';
import { type Renderable, Show, splitProps } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { Avatar as Primitive } from '@brishstack/primitives/avatar';
import * as look from '../../../components/avatar/look.js';

/** The first letters of the first and last word. A letter may be several characters, as in `কৃ`. */
function initials(name: string): string {
  const words = name.trim().split(/\s+/);
  const letters = new Intl.Segmenter(undefined, { granularity: 'grapheme' });
  const first = (word = '') => letters.segment(word)[Symbol.iterator]().next().value?.segment ?? '';
  return (first(words[0]) + (words.length > 1 ? first(words.at(-1)) : '')).toLocaleUpperCase();
}

export type AvatarProps = Omit<PartProps<'span'>, 'as' | 'render'> &
  Omit<VariantProps<typeof look.choices>, 'class' | 'className'> & {
    /** Whose it is, for screen readers and for the initials. Without it, the avatar is decoration. */
    name?: string | undefined;
    src?: string | undefined;
    /** Shows a dot, and says this: `Online`. */
    status?: string | undefined;
  };

/** A person's picture, or their initials while there is none. Children take the place of the initials. */
export function Avatar(props: AvatarProps): Renderable {
  const [own, rest] = splitProps(props, ['name', 'src', 'status', 'size', 'tone', 'class', 'children']);
  return (
    <Primitive.Root
      data-part="avatar"
      role={own.name ? 'img' : undefined}
      aria-label={[own.name, own.status].filter(Boolean).join(', ') || undefined}
      aria-hidden={own.name ? undefined : 'true'}
      {...rest}
      class={look.avatarClass({ size: own.size, tone: own.tone, class: own.class })}
    >
      <Show when={own.src}>
        <Primitive.Image src={own.src} alt="" class={look.image} />
      </Show>
      <Primitive.Fallback class={look.fallback}>
        {own.children ?? (own.name ? initials(own.name) : <UserIcon />)}
      </Primitive.Fallback>
      <Show when={own.status}>
        <span class={look.status} />
      </Show>
    </Primitive.Root>
  );
}
