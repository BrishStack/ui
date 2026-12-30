import { CheckIcon, CloseIcon, LockIcon, PlusIcon, UnlockIcon } from '@brishstack/icons/jsx';
import { createUniqueId, effect, For, type Renderable, Show, signal } from '@brishstack/js';
import { RadioGroup as Choices } from '@brishstack/primitives/radio-group';
import { colors } from '@brishstack/css/colors';
import {
  Button,
  ColorPicker,
  Combobox,
  IconButton,
  Input,
  Popover,
  SegmentedControl,
  Tooltip,
} from '../src/libraries/brishstack/index.js';
import { type GreyName, greyNames, mainNames } from '../src/theme/index.js';
import { fontFrom, fontName, fonts, isListed } from './fonts.js';
import { hexOf, isName, type Key, type Status, statuses, withColor, withGrey, withStatus } from './look.js';
import { Amount, Steps, Units } from './measure.js';
import { amounts } from './measures.js';
import { change, complain, locks, look, open, setLocks, setOpen } from './state.js';
import { say } from './words.js';

const palette = new Map(colors);
const shade = (name: string, step: number) => palette.get(`--color-${name}-${step}`);
/** What a choice looks like on the light and on the dark tools. */
const paint = (color: string) => {
  const [light, dark] =
    color === 'black'
      ? ['oklch(14% 0 0)', 'oklch(97% 0 0)']
      : isName(color)
        ? [shade(color, 600), shade(color, 400)]
        : [color, color];
  return { 'background-color': `light-dark(${light}, ${dark})` };
};

const swatch =
  'group relative grid h-9 min-w-0 cursor-pointer place-items-center rounded-control text-sm outline-offset-2 focus-visible:outline-2 focus-visible:outline-ring data-[state=checked]:rounded-ee-corner data-[state=checked]:shadow-[0_0_0_2px_var(--color-canvas),0_0_0_4px_var(--color-ink)]';

/** The 15 colours of `css`. With `main`, black too, and each says its name where there is room. */
function Swatches(props: {
  label: string;
  value: string;
  onChange: (color: string) => void;
  main?: boolean;
  class: string;
}): Renderable {
  return (
    <Choices.Root aria-label={props.label} value={props.value} onValueChange={props.onChange} class={props.class}>
      <For each={props.main ? ['black', ...mainNames] : [...mainNames]}>
        {(name) => (
          <Choices.Item
            value={name}
            aria-label={name}
            // Not `dark:`, which asks the device and not the switch.
            class={`${swatch} text-[light-dark(#fff,#000)]`}
            style={paint(name)}
          >
            <span class={props.main ? 'hidden xl:block' : 'hidden'}>{name}</span>
            <CheckIcon class={`size-4.5 group-data-[state=unchecked]:hidden ${props.main ? 'xl:hidden' : ''}`} />
          </Choices.Item>
        )}
      </For>
    </Choices.Root>
  );
}

function OwnColor(): Renderable {
  const own = () => look().color !== 'black' && !isName(look().color);
  return (
    <Popover.Root placement="bottom-end">
      <Popover.Trigger as={Button} class="h-9 min-h-9 w-9 px-0 xl:w-auto xl:px-3" aria-label={say.anyColor}>
        <Show when={own()} fallback={<PlusIcon class="size-4.5" />}>
          <span class="size-4.5 rounded-full border border-edge" style={{ 'background-color': look().color }} />
        </Show>
        <span class="hidden xl:inline">{say.any}</span>
      </Popover.Trigger>
      <Popover.Content aria-label={say.anyColor}>
        <ColorPicker
          defaultValue={own() ? hexOf(look().color) : '#8a3b7a'}
          onValueChange={(color) => change(withColor(look(), color), '', 'color')}
        />
        <p class="text-quiet">{say.moved}</p>
      </Popover.Content>
    </Popover.Root>
  );
}

/** One choice: its name, what it is now, and its lock. */
function Choice(props: { of: Key; name?: string; now: Renderable; children: Renderable }): Renderable {
  const locked = () => Boolean(locks()[props.of]);
  const name = props.name ?? say.choice[props.of];
  const id = createUniqueId();
  return (
    // biome-ignore lint/a11y/useSemanticElements: a fieldset has a look and a legend of its own.
    <div
      role="group"
      aria-labelledby={id}
      data-open={String(open() === props.of)}
      class="choice grid min-w-0 grid-cols-1 content-start gap-1.5"
    >
      <div class="flex h-7 items-center gap-2 text-sm">
        <span id={id} class="shrink-0 font-semibold">
          {name}
        </span>
        <div class="min-w-0 truncate text-quiet">{props.now}</div>
        <Tooltip.Root placement="top-end">
          <Tooltip.Trigger
            aria-pressed={locked() ? 'true' : 'false'}
            aria-label={say.keep(name)}
            onClick={() => setLocks({ ...locks(), [props.of]: !locked() })}
            class="ms-auto grid size-7 shrink-0 cursor-pointer place-items-center rounded-lg text-quiet outline-none hover:bg-soft focus-visible:outline-2 focus-visible:outline-ring aria-pressed:rounded-ee-corner aria-pressed:bg-soft aria-pressed:text-ink aria-pressed:inset-ring aria-pressed:inset-ring-edge"
          >
            <Show when={locked()} fallback={<UnlockIcon class="size-4" />}>
              <LockIcon class="size-4" />
            </Show>
          </Tooltip.Trigger>
          <Tooltip.Content>{say.keep(name)}</Tooltip.Content>
        </Tooltip.Root>
      </div>
      <div class="flex min-h-10 items-center">{props.children}</div>
    </div>
  );
}

const DEVICE = 'device';
const OTHER = 'other';
const kinds = new Map(fonts.map(({ name, kind }) => [name, kind]));

function FontChoice(props: { of: 'font' | 'headingFont'; label: string }): Renderable {
  let place: HTMLDivElement | undefined;
  const value = () => look()[props.of];
  const set = (list: string) => change({ ...look(), [props.of]: list });
  const [typing, setTyping] = signal(false);
  const [wrong, setWrong] = signal(false);
  // Undo and Shuffle bring a good one.
  effect(() => {
    value();
    setWrong(false);
  });
  /** The field that comes takes the focus of the one that goes. */
  const swap = (next: boolean) => {
    setTyping(next);
    setWrong(false);
    queueMicrotask(() => {
      const field = place?.querySelector('input');
      field?.focus();
      if (next) field?.select();
    });
  };
  const take = (event: Event) => {
    const field = event.target as HTMLInputElement;
    const list = fontFrom(field.value);
    setWrong(list === undefined);
    if (list === undefined) return void complain(say.badFont);
    set(list);
    field.value = fontName(list);
  };
  return (
    <div ref={place} class="w-full min-w-0">
      <Show
        when={typing() || !isListed(value())}
        fallback={
          <Combobox.Root
            value={value() || DEVICE}
            onValueChange={(next) => {
              if (next === OTHER) swap(true);
              else if (next) set(next === DEVICE ? '' : next);
            }}
            // The kind finds a font too ("bangla", "serif"), and the way to type a name is always there.
            filter={(name, query) =>
              name === say.typeName || `${name} ${kinds.get(name)}`.toLowerCase().includes(query.toLowerCase())
            }
          >
            <Combobox.Input aria-label={props.label} style={{ 'font-family': value() }} />
            <Combobox.Content>
              <For each={fonts}>
                {({ name, list, kind, face }) => (
                  <Combobox.Item value={list || DEVICE} textValue={name}>
                    <span class="flex items-baseline justify-between gap-3">
                      <span style={{ 'font-family': face }}>{name}</span>
                      <span class="text-sm text-quiet">{kind}</span>
                    </span>
                  </Combobox.Item>
                )}
              </For>
              <Combobox.Item value={OTHER}>{say.typeName}</Combobox.Item>
            </Combobox.Content>
          </Combobox.Root>
        }
      >
        <div class="flex w-full gap-1.5">
          <Input
            aria-label={say.byName(props.label)}
            aria-invalid={wrong() ? 'true' : undefined}
            placeholder={say.fontPlaceholder}
            maxlength={200}
            value={fontName(value())}
            onChange={take}
          />
          <IconButton
            label={say.backToList}
            variant="ghost"
            onClick={() => {
              if (!isListed(value())) set('');
              swap(false);
            }}
          >
            <CloseIcon />
          </IconButton>
        </div>
      </Show>
    </div>
  );
}

function StatusColor(props: { of: Status }): Renderable {
  const status = props.of;
  const color = () => look().status[status];
  return (
    <Popover.Root>
      <Popover.Trigger
        aria-label={`${say.statusColor(status)}: ${color()}`}
        class="h-9 max-w-16 flex-1 cursor-pointer rounded-control rounded-ee-corner outline-offset-2 focus-visible:outline-2 focus-visible:outline-ring aria-expanded:outline-2 aria-expanded:outline-ink"
        style={paint(color())}
      />
      <Popover.Content aria-label={say.statusColor(status)}>
        <p>
          <span class="font-semibold">{say.status[status]}</span> <span class="text-quiet">{color()}</span>
        </p>
        <Swatches
          label={say.statusColor(status)}
          value={color()}
          onChange={(next) => change(withStatus(look(), status, next))}
          class="grid grid-cols-5 gap-2"
        />
        <ColorPicker
          defaultValue={isName(color()) ? '#c98a00' : hexOf(color())}
          onValueChange={(next) => change(withStatus(look(), status, next), '', status)}
        />
      </Popover.Content>
    </Popover.Root>
  );
}

/** Everything one can choose. On a narrow screen one at a time. */
export function Tools(props: { ref: (el: HTMLElement) => void }): Renderable {
  return (
    <section
      ref={props.ref}
      aria-label={say.choices}
      class="top-0 z-20 grid grid-cols-1 gap-2 border-b border-line bg-canvas px-4 pt-2 pb-2.5 lg:gap-3 lg:px-6 lg:pt-3 lg:pb-3.5"
    >
      <div class="-mx-4 overflow-x-auto px-4 py-1 lg:hidden">
        <SegmentedControl.Root
          aria-label={say.whatToChange}
          value={open()}
          onValueChange={(next) => setOpen(next as Key)}
        >
          <For each={Object.entries(say.choice)}>
            {([key, name]) => (
              <SegmentedControl.Item value={key} class="shrink-0">
                {name}
              </SegmentedControl.Item>
            )}
          </For>
        </SegmentedControl.Root>
      </div>

      <div class="choices grid grid-cols-1 content-start gap-2 lg:gap-3">
        <Choice of="color" name={say.mainColor} now={look().color}>
          <div class="flex w-full items-start gap-2">
            <Swatches
              main
              label={say.mainColor}
              value={look().color}
              onChange={(color) => change(withColor(look(), color))}
              // Eight in a row, or fewer: with large text on a phone they would be too thin to press.
              class="grid min-w-0 flex-1 grid-cols-[repeat(auto-fill,minmax(max(24px,calc((100%-3.6rem)/8)),1fr))] gap-1.5 sm:gap-2 lg:grid-cols-16"
            />
            <OwnColor />
          </div>
        </Choice>

        <Show when={open() in amounts}>
          <Units class="min-h-10 lg:hidden" />
        </Show>
        <div class="grid grid-cols-1 gap-x-7 gap-y-2 lg:grid-cols-4 xl:grid-cols-[.95fr_.8fr_.95fr_.95fr_1.2fr_.95fr_1.1fr]">
          <Choice of="grey" now={look().grey}>
            <Choices.Root
              aria-label={say.choice.grey}
              value={look().grey}
              onValueChange={(grey) => change(withGrey(look(), grey as GreyName))}
              class="grid w-full grid-cols-5 gap-2"
            >
              <For each={[...greyNames]}>
                {(name) => (
                  <Choices.Item
                    value={name}
                    aria-label={name}
                    class={`${swatch} text-white`}
                    style={{ 'background-color': shade(name, 600) }}
                  >
                    <CheckIcon class="size-4.5 group-data-[state=unchecked]:hidden" />
                  </Choices.Item>
                )}
              </For>
            </Choices.Root>
          </Choice>
          <Choice of="status" now={say.colors}>
            <div class="flex w-full gap-1.5">
              <For each={[...statuses]}>{(status) => <StatusColor of={status} />}</For>
            </div>
          </Choice>
          <Choice of="font" now={say.font}>
            <FontChoice of="font" label={say.textFont} />
          </Choice>
          <Choice of="headingFont" now={say.font}>
            <FontChoice of="headingFont" label={say.headingFont} />
          </Choice>
          <Choice of="radius" now={<Steps of="radius" />}>
            <Amount of="radius" />
          </Choice>
          <Choice of="corner" now={look().radius > 0 && look().corner >= look().radius ? say.round : look().unit}>
            <Amount of="corner" />
          </Choice>
          <Choice of="size" now={<Steps of="size" />}>
            <Amount of="size" />
          </Choice>
        </div>
      </div>
    </section>
  );
}
