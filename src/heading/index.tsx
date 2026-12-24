import { type VariantProps, variants } from '@brishstack/css/merge';
import { type Renderable, splitProps } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { Polymorphic } from '@brishstack/primitives/internal';

const looks = {
  size: {
    sm: 'text-base leading-snug',
    md: 'text-lg leading-snug',
    lg: 'text-2xl leading-tight',
    xl: 'text-3xl leading-tight',
  },
};
const headingClass = variants({ base: 'font-heading font-[650] text-balance text-ink', variants: looks });
const sizes = { 1: 'xl', 2: 'lg', 3: 'md', 4: 'sm', 5: 'sm', 6: 'sm' } as const;

export type HeadingProps = PartProps<'h2'> &
  Omit<VariantProps<typeof looks>, 'class' | 'className'> & {
    /** Its place in the page's outline, 1 to 6. It sets the size too, unless you give one. Default 2. */
    level?: 1 | 2 | 3 | 4 | 5 | 6 | undefined;
  };

export function Heading(props: HeadingProps): Renderable {
  const [own, rest] = splitProps(props, ['level', 'size', 'class']);
  const level = () => own.level ?? 2;
  return (
    <Polymorphic
      tag={`h${level()}`}
      {...rest}
      class={headingClass({ size: own.size ?? sizes[level()], class: own.class })}
    />
  );
}
