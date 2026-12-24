import { type VariantProps, variants } from '@brishstack/css/merge';
import { type Renderable, splitProps } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { Polymorphic } from '@brishstack/primitives/internal';

const looks = {
  variant: {
    neutral: '',
    primary: 'badge-primary',
    outline: 'badge-outline',
    success: 'bg-success-soft text-success-text',
    warning: 'bg-warning-soft text-warning-text',
    danger: 'bg-danger-soft text-danger-text',
    info: 'bg-info-soft text-info-text',
  },
};
const badgeClass = variants({
  base: 'badge max-w-full whitespace-normal text-[0.8125rem] [&_svg]:size-3.5 [&_svg]:shrink-0',
  variants: looks,
});

export type BadgeProps = PartProps<'span'> & Omit<VariantProps<typeof looks>, 'class' | 'className'>;

/** A short state or count. It is round, because it cannot be pressed. */
export function Badge(props: BadgeProps): Renderable {
  const [own, rest] = splitProps(props, ['variant', 'class']);
  return <Polymorphic tag="span" {...rest} class={badgeClass({ variant: own.variant, class: own.class })} />;
}
