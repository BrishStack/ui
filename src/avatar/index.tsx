import { type VariantProps, variants } from '@brishstack/css/merge';
import { UserIcon } from '@brishstack/icons/jsx';
import { type Renderable, Show, splitProps } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { Avatar as Primitive } from '@brishstack/primitives/avatar';

const looks = {
  size: { sm: 'size-7 text-[0.6875rem]', md: 'size-9 text-[0.8125rem]', lg: 'size-12 text-base' },
  tone: {
    neutral: 'bg-soft text-ink',
    success: 'bg-success-soft text-success-text',
    warning: 'bg-warning-soft text-warning-text',
    danger: 'bg-danger-soft text-danger-text',
    info: 'bg-info-soft text-info-text',
  },
};
const avatarClass = variants({
  base: 'relative inline-grid shrink-0 place-items-center rounded-full leading-none font-semibold select-none [&_svg]:size-1/2',
  variants: looks,
  defaultVariants: { size: 'md', tone: 'neutral' },
});

/** The first letters of the first and last word. A letter may be several characters, as in `কৃ`. */
function initials(name: string): string {
  const words = name.trim().split(/\s+/);
  const letters = new Intl.Segmenter(undefined, { granularity: 'grapheme' });
  const first = (word = '') => letters.segment(word)[Symbol.iterator]().next().value?.segment ?? '';
  return (first(words[0]) + (words.length > 1 ? first(words.at(-1)) : '')).toLocaleUpperCase();
}

export type AvatarProps = Omit<PartProps<'span'>, 'as' | 'render'> &
  Omit<VariantProps<typeof looks>, 'class' | 'className'> & {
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
      class={avatarClass({ size: own.size, tone: own.tone, class: own.class })}
    >
      <Show when={own.src}>
        <Primitive.Image src={own.src} alt="" class="absolute inset-0 size-full rounded-full object-cover" />
      </Show>
      <Primitive.Fallback class="contents">
        {own.children ?? (own.name ? initials(own.name) : <UserIcon />)}
      </Primitive.Fallback>
      <Show when={own.status}>
        <span class="absolute end-0 bottom-0 size-1/4 min-h-2 min-w-2 rounded-full bg-success-text ring-2 ring-canvas" />
      </Show>
    </Primitive.Root>
  );
}
