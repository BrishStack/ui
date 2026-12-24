import { type VariantProps, variants } from '@brishstack/css/merge';
import { type Renderable, splitProps } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { Polymorphic } from '@brishstack/primitives/internal';

const looks = {
  size: { sm: 'text-[0.8125rem]', md: 'text-sm', lg: 'text-base' },
  tone: {
    ink: 'text-ink',
    quiet: 'text-quiet',
    primary: 'text-primary-text',
    success: 'text-success-text',
    warning: 'text-warning-text',
    danger: 'text-danger-text',
    info: 'text-info-text',
  },
};
const textClass = variants({
  base: 'max-w-prose leading-normal text-pretty',
  variants: looks,
  defaultVariants: { size: 'md', tone: 'ink' },
});

export type TextProps = PartProps<'p'> & Omit<VariantProps<typeof looks>, 'class' | 'className'>;

/** A paragraph. `as="span"` for words inside one. */
export function Text(props: TextProps): Renderable {
  const [own, rest] = splitProps(props, ['size', 'tone', 'class']);
  return <Polymorphic tag="p" {...rest} class={textClass({ size: own.size, tone: own.tone, class: own.class })} />;
}
