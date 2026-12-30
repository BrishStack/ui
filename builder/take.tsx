import { CheckIcon, CopyIcon } from '@brishstack/icons/jsx';
import { type Renderable, Show, signal } from '@brishstack/js';
import { Button, Input, Popover } from '../src/libraries/brishstack/index.js';
import { createTheme } from '../src/theme/index.js';
import { fontLink } from './fonts.js';
import { code, complain, look, options, tell } from './state.js';
import { say } from './words.js';

function Copy(props: { what: string; text: string }): Renderable {
  const [done, setDone] = signal(false);
  let timer: ReturnType<typeof setTimeout> | undefined;
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(props.text);
      setDone(true);
      tell(say.copiedWhat(props.what));
      clearTimeout(timer);
      timer = setTimeout(() => setDone(false), 2000);
    } catch {
      complain({ title: say.notCopied });
    }
  };
  return (
    // As wide as its longer text, so that it stays where it is.
    <Button size="sm" onClick={copy} aria-label={say.copyWhat(props.what)} class="w-24">
      <Show when={done()} fallback={<CopyIcon />}>
        <CheckIcon />
      </Show>
      {done() ? say.copied : say.copy}
    </Button>
  );
}

function Way(props: { title: string; what: string; text: string; children: Renderable }): Renderable {
  return (
    <div class="grid grid-cols-1 gap-2">
      <div class="flex items-center justify-between gap-3">
        <h2 class="font-semibold">{props.title}</h2>
        <Copy what={props.what} text={props.text} />
      </div>
      {props.children}
    </div>
  );
}

const box = 'rounded-lg bg-soft px-3 py-2.5 font-mono text-sm leading-relaxed';

/** The ways to take the theme along. */
export function Take(): Renderable {
  const command = () => `npx bsui apply ${code()}`;
  const css = () => createTheme(options()).css;
  const fonts = () => fontLink(look().font, look().headingFont);
  const link = () => `${location.origin}${location.pathname}#${code()}`;
  return (
    <Popover.Root placement="bottom-end">
      <Popover.Trigger as={Button} variant="primary">
        {say.use}
      </Popover.Trigger>
      <Popover.Content class="w-120 gap-5 p-5" aria-label={say.use}>
        <Way title={say.commandTitle} what={say.command} text={command()}>
          <p class={`${box} break-all`}>{command()}</p>
          <p class="text-quiet">
            {say.commandFirst} <code class="font-mono text-ink">npx bsui init --preset {code()}</code>
          </p>
        </Way>
        <Way title={say.cssTitle} what={say.css} text={css()}>
          {/* biome-ignore lint/a11y/useSemanticElements: the text must stay a pre. It scrolls, so the keyboard must reach it. */}
          <pre
            tabindex={0}
            role="region"
            aria-label={say.cssRegion}
            class={`${box} max-h-52 overflow-auto outline-none focus-visible:outline-2 focus-visible:outline-ring`}
          >
            {css()}
          </pre>
        </Way>
        <Show when={fonts()}>
          <Way title={say.fontLinkTitle} what={say.fontLink} text={fonts()}>
            <p class={`${box} break-all`}>{fonts()}</p>
            <p class="text-quiet">{say.fontLinkHelp}</p>
          </Way>
        </Show>
        <Way title={say.linkTitle} what={say.link} text={link()}>
          <Input readonly aria-label={say.linkField} value={link()} />
          <p class="text-quiet">{say.linkHelp}</p>
        </Way>
      </Popover.Content>
    </Popover.Root>
  );
}
