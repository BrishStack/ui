import { bx } from '@brishstack/css/merge';
import { EyeIcon, EyeOffIcon } from '@brishstack/icons/jsx';
import { For, type Renderable, Show, signal, splitProps } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { IconButton } from '../icon-button/index.js';
import { InputGroup } from '../input-group/index.js';
import * as look from '../../../components/password-input/look.js';

export type PasswordInputProps = PartProps<'input'> & {
  labels?: { show?: string | undefined; hide?: string | undefined } | undefined;
  /** How strong your own check says it is, 0 to 4, in words too. */
  strength?: { score: 0 | 1 | 2 | 3 | 4; text: string } | undefined;
};

/** A password, with a button to read what you typed. `autocomplete` is `current-password` unless you set it. */
export function PasswordInput(props: PasswordInputProps): Renderable {
  const [own, rest] = splitProps(props, ['class', 'labels', 'strength', 'type']);
  const [shown, setShown] = signal(false);
  const score = () => own.strength?.score ?? 0;
  const fill = () => (score() < 2 ? look.weak : score() < 3 ? look.fair : look.strong);
  return (
    <div class={bx(look.root, own.class)}>
      <InputGroup.Root>
        <InputGroup.Input
          autocomplete="current-password"
          autocapitalize="off"
          spellcheck="false"
          {...rest}
          type={shown() ? 'text' : 'password'}
        />
        <IconButton
          label={shown() ? (own.labels?.hide ?? 'Hide password') : (own.labels?.show ?? 'Show password')}
          size="sm"
          variant="ghost"
          class={look.button}
          disabled={Boolean(props.disabled)}
          onClick={() => setShown(!shown())}
        >
          <Show when={shown()} fallback={<EyeIcon />}>
            <EyeOffIcon />
          </Show>
        </IconButton>
      </InputGroup.Root>
      <Show when={own.strength !== undefined}>
        <div aria-hidden="true" class={look.meter}>
          <For each={[1, 2, 3, 4]}>{(step) => <span class={bx(look.bar, score() >= step && fill())} />}</For>
        </div>
      </Show>
      {/* Always there, because a live region added together with its text is often not read out. */}
      <p aria-live="polite" class={look.strength}>
        {own.strength?.text}
      </p>
    </div>
  );
}
