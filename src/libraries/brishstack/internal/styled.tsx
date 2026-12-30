import { bx } from '@brishstack/css/merge';
import { type Renderable, splitProps } from '@brishstack/js';
import type { JSX } from '@brishstack/js/jsx-runtime';
import type { PartProps } from '@brishstack/primitives';
import { Polymorphic } from '@brishstack/primitives/internal';

/** An element with a look and no behaviour. `class` wins over the look. */
export function styled<K extends keyof JSX.IntrinsicElements>(tag: K, look: string) {
  return (props: PartProps<K>): Renderable => {
    const [own, rest] = splitProps(props as { class?: string }, ['class']);
    return <Polymorphic tag={tag} {...rest} class={bx(look, own.class)} />;
  };
}
