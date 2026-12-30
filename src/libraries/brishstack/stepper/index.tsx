import { bx } from '@brishstack/css/merge';
import { CheckIcon } from '@brishstack/icons/jsx';
import { Index, type Renderable, Show, splitProps } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { VisuallyHidden } from '@brishstack/primitives/visually-hidden';
import * as look from '../../../components/stepper/look.js';

export type StepperStep = { title: Renderable; description?: Renderable };
export type StepperProps = Omit<PartProps<'ol'>, 'children' | 'as' | 'render'> & {
  steps: StepperStep[];
  /** The step you are at, counted from 1. One more than there are steps when all are done. */
  current: number;
  labels?: { done?: string | undefined } | undefined;
};

/** How far you are in something with a fixed number of steps. Under each other on a phone. */
export function Stepper(props: StepperProps): Renderable {
  const [own, rest] = splitProps(props, ['steps', 'current', 'labels', 'class']);
  const state = (index: number) => {
    const place = index + 1 - own.current;
    return place < 0 ? 'done' : place === 0 ? 'now' : 'later';
  };
  return (
    <ol {...rest} class={bx(look.root, own.class)}>
      <Index each={own.steps}>
        {(step, index) => (
          <li data-state={state(index)} aria-current={state(index) === 'now' ? 'step' : undefined} class={look.step}>
            <span class={look.mark}>
              <Show when={state(index) === 'done'} fallback={index + 1}>
                <CheckIcon class={look.check} />
                <VisuallyHidden>{own.labels?.done ?? 'Done'}</VisuallyHidden>
              </Show>
            </span>
            <span class={look.words}>
              <span class={look.title}>{step().title}</span>
              <Show when={step().description}>
                <span class={look.description}>{step().description}</span>
              </Show>
            </span>
          </li>
        )}
      </Index>
    </ol>
  );
}
