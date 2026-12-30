import { bx } from '@brishstack/css/merge';
import { CheckIcon } from '@brishstack/icons/jsx';
import { Index, type Renderable, Show, splitProps } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { VisuallyHidden } from '@brishstack/primitives/visually-hidden';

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
    <ol {...rest} class={bx('flex w-full min-w-0 flex-col gap-3.5 text-sm sm:flex-row', own.class)}>
      <Index each={own.steps}>
        {(step, index) => (
          <li
            data-state={state(index)}
            aria-current={state(index) === 'now' ? 'step' : undefined}
            class="group flex min-w-0 flex-1 gap-2.75 border-t-3 border-line pt-3 data-[state=done]:border-primary data-[state=now]:border-primary"
          >
            <span class="grid size-7 shrink-0 place-items-center rounded-[0.875rem] border border-edge font-semibold tabular-nums group-data-[state=done]:border-transparent group-data-[state=done]:bg-soft group-data-[state=done]:text-primary-text group-data-[state=now]:rounded-ee-[min(0.875rem,calc(var(--radius-corner)_+_max(0px,var(--radius-corner)_-_var(--radius-control)_+_0.01px)*9999))] group-data-[state=now]:border-primary group-data-[state=now]:bg-primary group-data-[state=now]:text-on-primary">
              <Show when={state(index) === 'done'} fallback={index + 1}>
                <CheckIcon class="size-4" />
                <VisuallyHidden>{own.labels?.done ?? 'Done'}</VisuallyHidden>
              </Show>
            </span>
            <span class="grid min-w-0 content-start pt-1">
              <span class="font-semibold">{step().title}</span>
              <Show when={step().description}>
                <span class="text-[0.8125rem] text-quiet">{step().description}</span>
              </Show>
            </span>
          </li>
        )}
      </Index>
    </ol>
  );
}
