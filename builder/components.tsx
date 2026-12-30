// Every component of `ui`, ready to use. The examples are those of the guides, in docs/. Loaded when it is first shown.
/// <reference types="vite/client" />
import { For, type Renderable, signal } from '@brishstack/js';
import { Alert, Button, Heading, Link, SearchInput } from '../src/libraries/brishstack/index.js';
import { fits, type Group, groups, guideOf, nameOf } from './component-list.js';
import { say } from './words.js';

const examples = import.meta.glob<() => Renderable>(
  ['../docs/*.md', '!../docs/commands.md', '!../docs/releasing.md', '!../docs/server.md', '!../docs/theming.md'],
  {
    query: '?example',
    import: 'default',
    eager: true,
  },
);

/** Where the example of the guide leaves out a look that a theme changes. */
const more: Record<string, () => Renderable> = {
  button: () => (
    <>
      <Button size="sm">Small</Button>
      <Button size="lg">Large</Button>
      <Button disabled>Sold out</Button>
    </>
  ),
  alert: () => (
    <>
      <Alert.Root variant="success">
        <Alert.Title>Your order is on its way</Alert.Title>
        <Alert.Description>It arrives on Tuesday.</Alert.Description>
      </Alert.Root>
      <Alert.Root variant="warning">
        <Alert.Title>Only 3 left</Alert.Title>
        <Alert.Description>The next harvest is in June.</Alert.Description>
      </Alert.Root>
    </>
  ),
};

/** They cannot wrap: on a phone with text twice as large they scroll. Not for all: a menu would be cut off. */
const scrolls = ['button-group', 'list', 'color-picker'];

function Item(props: { name: string; hidden: boolean }): Renderable {
  const Example = examples[`../docs/${props.name}.md`] as () => Renderable;
  const id = `name-${props.name}`;
  return (
    <div hidden={props.hidden} class="flex min-w-0 flex-col gap-2 [&[hidden]]:hidden">
      <div class="flex flex-wrap items-baseline justify-between gap-x-3">
        <Heading id={id} level={3} size="sm" class="min-w-0 wrap-anywhere">
          {nameOf(props.name)}
        </Heading>
        <Link external href={guideOf(props.name)} class="text-sm">
          {say.guide}
          <span class="sr-only"> {say.guideTo(nameOf(props.name))}</span>
        </Link>
      </div>
      {/* From the top and the start, so that what opens or changes its words moves nothing before it. */}
      {/* biome-ignore lint/a11y/useSemanticElements: a fieldset has a look and a legend of its own. */}
      <div
        role="group"
        aria-labelledby={id}
        class={`flex flex-1 flex-wrap content-start items-center gap-3 rounded-panel border border-line bg-surface p-4 *:min-w-0 [&>:not(.fixed)]:max-w-full sm:p-6 ${scrolls.includes(props.name) ? 'overflow-x-auto' : ''}`}
      >
        <Example />
        {more[props.name]?.()}
      </div>
    </div>
  );
}

export default function Components(): Renderable {
  const [query, setQuery] = signal('');
  const keys = Object.keys(groups) as Group[];
  const found = (group: Group) => groups[group].filter((name) => fits(name, query())).length;
  const all = () => keys.reduce((sum, group) => sum + found(group), 0);
  const headings = {} as Record<Group, HTMLElement>;
  const jump = (group: Group) => {
    headings[group].scrollIntoView({ block: 'start', behavior: 'instant' });
    headings[group].focus({ preventScroll: true });
  };
  return (
    // The examples are in English, whatever the language of the shop is. No grid here or on the sections: in Safari,
    // one inside another laid out all components again for each picture of a moving spinner, 70 ms every time.
    <div lang="en">
      <div class="finder z-10 -mx-4 -mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-line bg-soft px-4 py-3 lg:-mx-6 lg:-mt-6 lg:px-6 @6xl:sticky @6xl:top-0">
        <SearchInput
          aria-label={say.findComponent}
          placeholder={say.findComponent}
          class="w-full @3xl:w-64"
          onInput={(event) => {
            setQuery(event.currentTarget.value);
            // What fits starts at the top, also for a person who was further down.
            scrollTo({ top: 0, behavior: 'instant' });
          }}
        />
        <p role="status" class="min-w-0 text-sm">
          <bdi>{say.found(all())}</bdi>
        </p>
        <nav aria-label={say.groups} class="@6xl:ms-auto">
          <ul class="-mx-3 flex flex-wrap gap-1">
            <For each={keys}>
              {(group) => (
                <li>
                  <Button size="sm" variant="ghost" disabled={!found(group)} onClick={() => jump(group)}>
                    {say.group[group]}
                  </Button>
                </li>
              )}
            </For>
          </ul>
        </nav>
      </div>
      <For each={keys}>
        {(group) => (
          <section aria-labelledby={`group-${group}`} hidden={!found(group)} class="mt-8">
            <Heading
              ref={(el: HTMLElement) => {
                headings[group] = el;
              }}
              id={`group-${group}`}
              tabindex={-1}
              class="mb-4 w-fit rounded-control outline-offset-4 focus-visible:outline-2 focus-visible:outline-ring"
            >
              {say.group[group]}
            </Heading>
            <div class="grid grid-cols-1 gap-x-5 gap-y-6 @3xl:grid-cols-2 @6xl:grid-cols-3">
              <For each={groups[group]}>{(name) => <Item name={name} hidden={!fits(name, query())} />}</For>
            </div>
          </section>
        )}
      </For>
    </div>
  );
}
