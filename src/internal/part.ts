import type { Component, Renderable } from '@brishstack/js';
import type { JSX } from '@brishstack/js/jsx-runtime';
import type { PartProps } from '@brishstack/primitives';

type AnyComponent = Component<never>;
type PropsOf<C> = C extends (props: infer P) => unknown ? P : never;

/**
 * A component whose `as` decides what else it accepts: `as={Button}` takes Button's props and `as="a"`
 * a link's. Any other tag takes those of the element `K`. `Own` are the component's own props.
 */
export interface Part<K extends keyof JSX.IntrinsicElements, Own = unknown> {
  <C extends AnyComponent>(props: { as: C } & Omit<PropsOf<C>, 'as' | keyof Own> & Own): Renderable;
  (props: { as: 'a' } & Omit<PartProps<'a'>, 'as' | keyof Own> & Own): Renderable;
  // Last, because TypeScript reads the last signature when another part is given this one in `as`.
  (props: { as?: string | undefined } & Omit<PartProps<K>, 'as' | keyof Own> & Own): Renderable;
}
