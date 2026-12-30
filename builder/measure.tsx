import { ChevronDownIcon } from '@brishstack/icons/jsx';
import { For, type Renderable, Show } from '@brishstack/js';
import { Button, Input, Popover, SegmentedControl, Slider } from '../src/libraries/brishstack/index.js';
import { type Look, parts } from './look.js';
import {
  type Amounts,
  amountOf,
  amounts,
  pixelsFrom,
  type Stepped,
  shown,
  stepOf,
  steps,
  withAmount,
  withStep,
} from './measures.js';
import { change, look } from './state.js';
import { say } from './words.js';

/** A slider for a feeling, and a field for the exact number. */
export function Amount(props: { of: Amounts }): Renderable {
  const { of } = props;
  const name = say.measure[of];
  const [least, most] = amounts[of].slide;
  const now = () => amountOf(look(), of);
  const text = () => shown(of, now(), look().unit);
  const typed = (event: Event) => {
    const field = event.target as HTMLInputElement;
    const pixels = pixelsFrom(field.value, of, look().unit);
    // The same text again changes nothing: a rounded number would move by a hair.
    if (pixels !== undefined && field.value !== text() && pixels !== now()) change(withAmount(look(), of, pixels));
    field.value = text();
  };
  return (
    <div class="flex w-full min-w-0 items-center gap-2">
      <Slider
        label={name}
        min={least}
        max={most}
        value={[Math.min(most, Math.max(least, now()))]}
        onValueChange={([next]) => next !== undefined && change(withAmount(look(), of, next), '', of)}
        class="min-w-0 flex-1"
      />
      <Input
        aria-label={say.inUnit(name, look().unit)}
        inputmode="decimal"
        autocomplete="off"
        value={text()}
        onChange={typed}
        class="w-18 shrink-0 px-2 text-center tabular-nums"
      />
    </div>
  );
}

/** The step it is on now. It opens all steps, and each part on its own. */
export function Steps(props: { of: Stepped }): Renderable {
  const { of } = props;
  const step = () => stepOf(look(), of);
  return (
    <Popover.Root placement="bottom-end">
      <Popover.Trigger
        class="flex h-7 w-24 min-w-0 cursor-pointer items-center justify-between gap-1 rounded-lg px-1.5 text-quiet -outline-offset-2 hover:bg-soft hover:text-ink focus-visible:outline-2 focus-visible:outline-ring"
        aria-label={say.stepsAndParts(say.measure[of], step())}
      >
        <span class="truncate">{step() ?? say.ownStep}</span>
        <ChevronDownIcon class="size-4 shrink-0" />
      </Popover.Trigger>
      <Popover.Content aria-label={say.measure[of]} class="w-92 gap-4 p-5">
        <SegmentedControl.Root
          aria-label={say.steps}
          value={step() ?? ''}
          onValueChange={(name) => change(withStep(look(), of, name), name)}
          class="w-full"
        >
          <For each={Object.keys(steps[of])}>
            {(name) => (
              <SegmentedControl.Item value={name} class="flex-1">
                {name}
              </SegmentedControl.Item>
            )}
          </For>
        </SegmentedControl.Root>
        <For each={[...parts[of]]}>
          {(part) => (
            <div class="grid grid-cols-1 gap-1">
              <div class="flex h-8 items-center justify-between gap-2">
                <h2 class="font-semibold">{say.measure[part]}</h2>
                <Show when={look().own[part] !== undefined} fallback={<span class="text-quiet">{say.follows}</span>}>
                  <Button
                    size="sm"
                    variant="ghost"
                    aria-label={say.followPart(say.measure[part])}
                    onClick={(event: MouseEvent) => {
                      // This button goes: the focus stays with its part.
                      const slider = (event.currentTarget as Element)
                        .closest('.grid')
                        ?.querySelector<HTMLElement>('[role=slider]');
                      change(withAmount(look(), part, undefined));
                      slider?.focus();
                    }}
                  >
                    {say.followAgain}
                  </Button>
                </Show>
              </div>
              <Amount of={part} />
            </div>
          )}
        </For>
      </Popover.Content>
    </Popover.Root>
  );
}

export function Units(props: { class: string }): Renderable {
  const help = () => say.units[look().unit];
  return (
    <div class={`flex items-center gap-x-3 gap-y-1 max-lg:flex-wrap ${props.class}`}>
      <span class="text-sm text-quiet max-xl:hidden">{help()}</span>
      <SegmentedControl.Root
        aria-label={say.unit}
        class="max-w-full shrink-0"
        value={look().unit}
        onValueChange={(next) => {
          const unit = next as Look['unit'];
          change({ ...look(), unit }, say.measuredIn(unit));
        }}
      >
        <For each={Object.keys(say.units)}>
          {(unit) => <SegmentedControl.Item value={unit}>{unit}</SegmentedControl.Item>}
        </For>
      </SegmentedControl.Root>
      <span class="flex-1 basis-24 text-sm text-quiet lg:hidden">{help()}</span>
    </div>
  );
}
