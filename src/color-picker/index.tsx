import { bx } from '@brishstack/css/merge';
import { PipetteIcon } from '@brishstack/icons/jsx';
import { onMount, type Renderable, Show, signal, splitProps } from '@brishstack/js';
import { type ColorPickerRootProps, ColorPicker as Primitive } from '@brishstack/primitives/color-picker';
import { createControllable } from '@brishstack/primitives/internal';
import { IconButton } from '../icon-button/index.js';
import { Input } from '../input/index.js';

export type ColorPickerProps = Omit<ColorPickerRootProps, 'children'> & {
  labels?:
    | {
        area?: string | undefined;
        hue?: string | undefined;
        input?: string | undefined;
        screen?: string | undefined;
      }
    | undefined;
};

type EyeDropper = new () => { open: () => Promise<{ sRGBHex: string }> };

const thumb =
  'relative w-full cursor-pointer outline-none after:absolute after:start-(--bs-color-x) after:-ms-2.25 after:size-4.5 after:rounded-full after:border-3 after:border-white after:shadow-[0_0_0_1px_rgb(0_0_0/0.55)] focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-ring';

/** A colour: by eye, by its code, or from anywhere on the screen in browsers that can do that. */
export function ColorPicker(props: ColorPickerProps): Renderable {
  const [own, rest] = splitProps(props, ['value', 'defaultValue', 'onValueChange', 'labels', 'class']);
  const [value, setValue] = createControllable<string | undefined>({
    value: () => own.value,
    defaultValue: own.defaultValue,
    onChange: (next) => next && own.onValueChange?.(next),
  });
  const [Dropper, setDropper] = signal<{ make: EyeDropper } | undefined>(undefined);
  // Asked in the browser only, so that a page made on a server is the same at first.
  onMount(() => {
    const make = (window as { EyeDropper?: EyeDropper }).EyeDropper;
    if (make) setDropper({ make });
  });
  const pick = async () => {
    const make = Dropper()?.make;
    // Escape ends it with an error: nothing was picked.
    const picked = make && (await new make().open().catch(() => undefined));
    if (picked) setValue(picked.sRGBHex);
  };
  return (
    <Primitive.Root
      role="group"
      {...rest}
      value={value()}
      onValueChange={setValue}
      class={bx('grid w-full max-w-74 min-w-0 grid-cols-1 gap-3 text-sm text-ink', own.class)}
    >
      <Primitive.Area
        aria-label={own.labels?.area ?? 'Saturation and brightness'}
        class={`${thumb} h-28 rounded-control bg-[linear-gradient(to_top,#000,transparent),linear-gradient(to_right,#fff,hsl(var(--bs-color-hue)_100%_50%))] after:top-(--bs-color-y) after:-mt-2.25 rtl:bg-[linear-gradient(to_top,#000,transparent),linear-gradient(to_left,#fff,hsl(var(--bs-color-hue)_100%_50%))]`}
      />
      <Primitive.Hue
        aria-label={own.labels?.hue ?? 'Hue'}
        class={`${thumb} h-3 rounded-full bg-[linear-gradient(to_right,red,#ff0,#0f0,#0ff,#00f,#f0f,red)] after:-top-0.75 rtl:bg-[linear-gradient(to_left,red,#ff0,#0f0,#0ff,#00f,#f0f,red)]`}
      />
      <div class="flex items-center gap-2">
        <Primitive.Swatch class="size-(--ui-control) shrink-0 rounded-control inset-ring inset-ring-edge" />
        <Primitive.Input as={Input as never} aria-label={own.labels?.input ?? 'Colour code'} class="uppercase" />
        <Show when={Dropper()}>
          <IconButton label={own.labels?.screen ?? 'Pick from the screen'} onClick={pick}>
            <PipetteIcon />
          </IconButton>
        </Show>
      </div>
    </Primitive.Root>
  );
}
