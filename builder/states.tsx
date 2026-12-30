// The parts whose look depends on their state, side by side. Loaded when it is first shown.
import { SearchIcon } from '@brishstack/icons/jsx';
import { For, onMount, type Renderable, Show } from '@brishstack/js';
import {
  Button,
  Calendar,
  Checkbox,
  IconButton,
  Input,
  Link,
  Listbox,
  RadioGroup,
  SegmentedControl,
  Select,
  Slider,
  Switch,
  Table,
  Tabs,
  Textarea,
  Toggle,
} from '../src/libraries/brishstack/index.js';
import { drawStates, looks } from './draw-states.js';
import { say } from './words.js';

type State = keyof typeof say.states;
const states = Object.keys(say.states) as State[];

interface Row {
  name: string;
  /** The states it has, besides the normal one. */
  has: State[];
  /** The element that a person points at or goes to. */
  part: string;
  draw: (state: State) => Renderable;
}

const button = (variant: 'primary' | 'outline' | 'soft' | 'ghost' | 'danger'): Row => ({
  name: `Button, ${variant}`,
  has: ['hover', 'focus', 'disabled', 'busy'],
  part: 'button',
  draw: (state) => (
    <Button variant={variant} disabled={state === 'disabled'} loading={state === 'busy'}>
      {variant === 'danger' ? 'Delete' : 'Save'}
    </Button>
  ),
});
const wrong = (state: State) => (state === 'wrong' ? 'true' : undefined);
/** These choose what gets the focus, so one with the focus is always the chosen one. */
const first = (state: State) => (state === 'chosen' || state === 'focus' ? 'a' : 'b');
const day = { year: 2026, month: 12, day: 9 };

const rows: Row[] = [
  ...(['primary', 'outline', 'soft', 'ghost', 'danger'] as const).map(button),
  {
    name: 'IconButton',
    has: ['hover', 'focus', 'disabled', 'busy'],
    part: 'button',
    draw: (state) => (
      <IconButton label="Search" disabled={state === 'disabled'} loading={state === 'busy'}>
        <SearchIcon />
      </IconButton>
    ),
  },
  {
    name: 'Input',
    has: ['focus', 'disabled', 'wrong'],
    part: 'input',
    draw: (state) => (
      <Input
        aria-label="Name"
        value="Mei Lin"
        class="w-28"
        disabled={state === 'disabled'}
        aria-invalid={wrong(state)}
      />
    ),
  },
  {
    name: 'Textarea',
    has: ['focus', 'disabled', 'wrong'],
    part: 'textarea',
    draw: (state) => (
      <Textarea
        aria-label="Note"
        value="Ring twice"
        class="min-h-16 w-28 resize-none"
        disabled={state === 'disabled'}
        aria-invalid={wrong(state)}
      />
    ),
  },
  {
    name: 'Select',
    has: ['focus', 'disabled', 'wrong'],
    part: 'button',
    draw: (state) => (
      <Select.Root defaultValue="Large" disabled={state === 'disabled'}>
        <Select.Trigger aria-label="Cup size" class="w-28" aria-invalid={wrong(state)} />
        <Select.Content>
          <For each={['Small', 'Large']}>{(size) => <Select.Item value={size}>{size}</Select.Item>}</For>
        </Select.Content>
      </Select.Root>
    ),
  },
  {
    name: 'Checkbox',
    has: ['focus', 'disabled', 'wrong', 'chosen'],
    part: 'button',
    draw: (state) => (
      <div class="grid justify-items-start gap-2">
        <Checkbox defaultChecked={state === 'chosen'} disabled={state === 'disabled'} aria-invalid={wrong(state)}>
          Gift
        </Checkbox>
        <Show when={state === 'chosen'}>
          <Checkbox defaultChecked="indeterminate">Some</Checkbox>
        </Show>
      </div>
    ),
  },
  {
    name: 'RadioGroup',
    has: ['hover', 'focus', 'disabled', 'chosen'],
    part: 'button',
    draw: (state) => (
      <RadioGroup.Root aria-label="Delivery" class="w-28" defaultValue={state === 'chosen' ? 'home' : undefined}>
        <RadioGroup.Item value="home" disabled={state === 'disabled'}>
          Home
        </RadioGroup.Item>
      </RadioGroup.Root>
    ),
  },
  {
    name: 'Switch',
    has: ['focus', 'disabled', 'chosen'],
    part: 'button',
    draw: (state) => (
      <Switch class="w-28" defaultChecked={state === 'chosen'} disabled={state === 'disabled'}>
        Alerts
      </Switch>
    ),
  },
  {
    name: 'Slider',
    has: ['focus', 'disabled'],
    part: '[role=slider]',
    draw: (state) => <Slider label="Volume" defaultValue={[40]} class="w-28" disabled={state === 'disabled'} />,
  },
  {
    name: 'Toggle',
    has: ['hover', 'focus', 'disabled', 'chosen'],
    part: 'button',
    draw: (state) => (
      <Toggle defaultPressed={state === 'chosen'} disabled={state === 'disabled'}>
        Bold
      </Toggle>
    ),
  },
  {
    name: 'SegmentedControl',
    has: ['hover', 'focus', 'disabled', 'chosen'],
    part: 'button',
    draw: (state) => (
      <SegmentedControl.Root aria-label="Show" defaultValue={first(state)}>
        <SegmentedControl.Item value="a" disabled={state === 'disabled'}>
          Day
        </SegmentedControl.Item>
        <SegmentedControl.Item value="b">All</SegmentedControl.Item>
      </SegmentedControl.Root>
    ),
  },
  {
    name: 'Tabs',
    has: ['hover', 'focus', 'disabled', 'chosen'],
    part: 'button',
    draw: (state) => (
      <Tabs.Root defaultValue={first(state)} class="w-fit gap-1">
        <Tabs.List aria-label="Tea">
          <Tabs.Trigger value="a" disabled={state === 'disabled'}>
            Tea
          </Tabs.Trigger>
          <Tabs.Trigger value="b">Cups</Tabs.Trigger>
        </Tabs.List>
        <Tabs.Content value="a">12 kinds</Tabs.Content>
        <Tabs.Content value="b">5 sizes</Tabs.Content>
      </Tabs.Root>
    ),
  },
  {
    name: 'Listbox, a row',
    has: ['hover', 'focus', 'disabled', 'chosen'],
    part: '[role=option]',
    draw: (state) => (
      <Listbox.Root aria-label="Tea" class="w-28" defaultValue={state === 'chosen' ? 'Mint' : undefined}>
        <Listbox.Item value="Mint" disabled={state === 'disabled'}>
          Mint
        </Listbox.Item>
      </Listbox.Root>
    ),
  },
  {
    name: 'Link',
    has: ['hover', 'focus'],
    part: 'a',
    draw: () => <Link href="#">All teas</Link>,
  },
  {
    name: 'Calendar, a day',
    has: ['hover', 'focus', 'disabled', 'chosen'],
    part: '[data-date="2026-12-09"]',
    // Three days of a month. The others are out of its range, so the keyboard does not go to them.
    draw: (state) => (
      <Calendar
        locale="en-GB"
        min={{ ...day, day: 7 }}
        max={day}
        defaultValue={state === 'chosen' ? day : undefined}
        isDateUnavailable={(date) => state === 'disabled' && date.day === day.day}
        class="w-28 border-0 bg-transparent p-0 [&_button]:text-sm! [&_td:nth-child(n+4)]:hidden [&_thead]:hidden [&_tr:not(:nth-child(2))]:hidden [&>:first-child]:hidden"
      />
    ),
  },
];

/** A drawn state is a picture: nothing in it can be reached, or is read out. */
function Picture(props: { row: Row; state: State }): Renderable {
  let place!: HTMLDivElement;
  onMount(() => {
    const look = looks[props.state as keyof typeof looks];
    if (look) place.querySelector(props.row.part)?.setAttribute('data-look', look);
  });
  return (
    <>
      <span class="sr-only">{say.picture}</span>
      <div
        inert
        ref={(el: HTMLDivElement) => {
          place = el;
        }}
      >
        {props.row.draw(props.state)}
      </div>
    </>
  );
}

function Cell(props: { row: Row; state: State }): Renderable {
  const { row, state } = props;
  if (state !== 'normal' && !row.has.includes(state))
    return (
      <Table.Cell class="text-quiet">
        <span aria-hidden="true">–</span>
        <span class="sr-only">{say.noState}</span>
      </Table.Cell>
    );
  return (
    <Table.Cell class="py-3">
      {state === 'normal' ? row.draw(state) : <Picture row={row} state={state} />}
      {/* Where the heads of the columns do not stay in view. */}
      <span aria-hidden="true" class="mt-1.5 block text-xs text-quiet @6xl:hidden">
        {say.states[state]}
      </span>
    </Table.Cell>
  );
}

drawStates(document);

export default function States(): Renderable {
  return (
    <div lang="en" class="grid grid-cols-1 gap-4">
      <p class="text-sm">{say.statesHelp}</p>
      <Table.Root aria-label={say.views.states} class="@6xl:overflow-clip">
        <Table.Header class="@6xl:sticky @6xl:top-0 @6xl:z-10">
          <Table.Row>
            <For each={[say.part, ...states.map((state) => say.states[state])]}>
              {(name) => <Table.Head>{name}</Table.Head>}
            </For>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          <For each={rows}>
            {(row) => (
              <Table.Row>
                <Table.Head scope="row" class="start-0 z-2 min-w-30 bg-surface whitespace-normal @2xs:sticky">
                  {row.name}
                </Table.Head>
                <For each={states}>{(state) => <Cell row={row} state={state} />}</For>
              </Table.Row>
            )}
          </For>
        </Table.Body>
      </Table.Root>
    </div>
  );
}
