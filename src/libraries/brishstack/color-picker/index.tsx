import { bx } from '@brishstack/css/merge';
import { PipetteIcon } from '@brishstack/icons/jsx';
import { onMount, type Renderable, Show, signal, splitProps } from '@brishstack/js';
import { type ColorPickerRootProps, ColorPicker as Primitive } from '@brishstack/primitives/color-picker';
import { createControllable } from '@brishstack/primitives/internal';
import { IconButton } from '../icon-button/index.js';
import { Input } from '../input/index.js';
import * as look from '../../../components/color-picker/look.js';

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
    <Primitive.Root role="group" {...rest} value={value()} onValueChange={setValue} class={bx(look.root, own.class)}>
      <Primitive.Area aria-label={own.labels?.area ?? 'Saturation and brightness'} class={look.area} />
      <Primitive.Hue aria-label={own.labels?.hue ?? 'Hue'} class={look.hue} />
      <div class={look.fields}>
        <Primitive.Swatch class={look.swatch} />
        <Primitive.Input as={Input as never} aria-label={own.labels?.input ?? 'Colour code'} class={look.input} />
        <Show when={Dropper()}>
          <IconButton
            label={own.labels?.screen ?? 'Pick from the screen'}
            disabled={Boolean(rest.disabled)}
            onClick={pick}
          >
            <PipetteIcon />
          </IconButton>
        </Show>
      </div>
    </Primitive.Root>
  );
}
