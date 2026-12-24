import { CloseIcon, SearchIcon } from '@brishstack/icons/jsx';
import { effect, type Renderable, Show, signal, splitProps } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { mergeRefs } from '@brishstack/primitives/internal';
import { IconButton } from '../icon-button/index.js';
import { InputGroup } from '../input-group/index.js';

export type SearchInputProps = PartProps<'input'> & { labels?: { clear?: string | undefined } | undefined };

/** A field to search in, with a button that empties it. Name it with a label or `aria-label`. */
export function SearchInput(props: SearchInputProps): Renderable {
  const [own, rest] = splitProps(props, ['class', 'labels', 'ref', 'onInput']);
  const [filled, setFilled] = signal(Boolean(props.value));
  let input: HTMLInputElement | undefined;
  // A value set from outside, too.
  effect(() => {
    setFilled(Boolean(props.value ?? input?.value));
  });
  const clear = () => {
    if (!input) return;
    input.value = '';
    // As if it was emptied by hand, so that `onInput` hears of it.
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.focus();
  };
  return (
    <InputGroup.Root class={own.class}>
      <InputGroup.Addon>
        <SearchIcon />
      </InputGroup.Addon>
      <InputGroup.Input
        type="search"
        {...rest}
        ref={mergeRefs<HTMLInputElement>(own.ref as never, (el) => {
          input = el;
        })}
        onInput={(event: InputEvent) => {
          setFilled(Boolean((event.currentTarget as HTMLInputElement).value));
          (own.onInput as ((event: InputEvent) => void) | undefined)?.(event);
        }}
        class="appearance-none [&::-webkit-search-cancel-button]:hidden"
      />
      <Show when={filled() && !props.disabled}>
        <IconButton
          label={own.labels?.clear ?? 'Clear'}
          size="sm"
          variant="ghost"
          class="-me-2 size-7 min-h-0 text-quiet"
          onClick={clear}
        >
          <CloseIcon />
        </IconButton>
      </Show>
    </InputGroup.Root>
  );
}
