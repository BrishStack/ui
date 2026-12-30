import { RedoIcon, ShuffleIcon, UndoIcon } from '@brishstack/icons/jsx';
import { effect, type Renderable } from '@brishstack/js';
import { render } from '@brishstack/web';
import { Toaster, Toolbar, Tooltip } from '../src/libraries/brishstack/index.js';
import { Tools } from './choices.js';
import { loadFonts } from './fonts.js';
import { Preview } from './frame.js';
import { Units } from './measure.js';
import {
  canRedo,
  canUndo,
  followAddress,
  followPresses,
  look,
  redo,
  reset,
  says,
  shuffle,
  toaster,
  undo,
} from './state.js';
import { Take } from './take.js';
import { say } from './words.js';
import './app.css';

/** Undo or redo. At the end of the way it keeps the focus, so it is not `disabled`. */
function Step(props: { name: string; can: boolean; onClick: () => void; children: Renderable }): Renderable {
  return (
    <Tooltip.Root>
      <Tooltip.Trigger
        as={Toolbar.Button}
        aria-label={props.name}
        aria-disabled={props.can ? undefined : 'true'}
        onClick={props.onClick}
        class="aria-disabled:cursor-not-allowed aria-disabled:opacity-50 aria-disabled:hover:bg-transparent"
      >
        {props.children}
      </Tooltip.Trigger>
      <Tooltip.Content>{props.name}</Tooltip.Content>
    </Tooltip.Root>
  );
}

function Top(props: { onSkip: () => void }): Renderable {
  return (
    <header class="flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-line px-4 py-2 lg:px-6">
      <button
        type="button"
        onClick={props.onSkip}
        class="sr-only rounded-control bg-surface focus:not-sr-only focus:px-3 focus:py-2 focus:outline-2 focus:outline-ring"
      >
        {say.skip}
      </button>
      <h1 class="text-base font-semibold max-lg:w-full lg:me-3">{say.title}</h1>
      <Toolbar.Root aria-label={say.changes} class="me-auto">
        <Step name={say.undo} can={canUndo()} onClick={undo}>
          <UndoIcon />
        </Step>
        <Step name={say.redo} can={canRedo()} onClick={redo}>
          <RedoIcon />
        </Step>
        <Toolbar.Separator />
        <Toolbar.Button aria-label={say.shuffle} onClick={shuffle}>
          <ShuffleIcon /> <span class="hidden sm:inline">{say.shuffle}</span>
        </Toolbar.Button>
        <Toolbar.Button onClick={reset}>{say.reset}</Toolbar.Button>
      </Toolbar.Root>
      <Units class="max-lg:hidden" />
      <Take />
    </header>
  );
}

function Page(): Renderable {
  let tools!: HTMLElement;
  let frame!: HTMLIFrameElement;
  // The fields of the two fonts show their own font.
  effect(() => loadFonts(look().font, look().headingFont));
  return (
    <div class="flex min-h-dvh flex-col">
      <Top onSkip={() => frame.focus()} />
      <Tools
        ref={(el) => {
          tools = el;
        }}
      />
      <Preview
        tools={() => tools}
        frame={(el) => {
          frame = el;
        }}
      />
      <p role="status" class="sr-only">
        {says()}
      </p>
      <Toaster toaster={toaster} />
    </div>
  );
}

followPresses();
render(() => <Page />, document.getElementById('app') as HTMLElement);
followAddress();
