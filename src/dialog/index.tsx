import { bx, type VariantProps, variants } from '@brishstack/css/merge';
import { CloseIcon } from '@brishstack/icons/jsx';
import { mergeProps, type Renderable, Show, splitProps } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { type DialogRootProps, Dialog as Primitive } from '@brishstack/primitives/dialog';
import { buttonClass } from '../button/index.js';
import type { Part } from '../internal/part.js';
import { useThemeScope } from '../theme-scope/index.js';

const looks = { size: { sm: 'max-w-sm', md: 'max-w-lg', lg: 'max-w-2xl' } };

const contentClass = variants({
  // It belongs to the whole page, not to one control, so no corner points.
  base: 'fixed inset-0 z-50 m-auto flex h-fit max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] flex-col gap-4 overflow-y-auto rounded-panel border border-line bg-surface p-5 text-sm text-ink shadow-2xl outline-none data-[state=closed]:animate-[ui-rise-out_120ms_ease-in] data-[state=open]:animate-[ui-rise-in_160ms_ease-out] motion-reduce:animate-none!',
  variants: looks,
  defaultVariants: { size: 'md' },
});

function Root(props: DialogRootProps): Renderable {
  const labels = { labels: { close: 'Close' } };
  return <Primitive.Root {...mergeProps(labels, props)} />;
}

export type DialogContentProps = PartProps<'div'> &
  Omit<VariantProps<typeof looks>, 'class' | 'className'> & {
    /** The cross in the corner. Leave it out only when the dialog has another way to close. Default: yes. */
    closeButton?: boolean | undefined;
  };

/** The dialog over its backdrop. A long `Body` scrolls while the title and the footer stay. */
function Content(props: DialogContentProps): Renderable {
  const scope = useThemeScope();
  const [own, rest] = splitProps(props, ['size', 'class', 'closeButton', 'children']);
  return (
    <>
      <Primitive.Overlay
        data-part="overlay"
        class={bx(
          'fixed inset-0 z-50 bg-black/45 data-[state=closed]:animate-[ui-fade-out_120ms_ease-in] data-[state=open]:animate-[ui-fade-in_160ms_ease-out] motion-reduce:animate-none!',
          scope(),
        )}
      />
      <Primitive.Content {...rest} class={contentClass({ size: own.size, class: [scope(), own.class] })}>
        {own.children}
        <Show when={own.closeButton ?? true}>
          <Primitive.Close
            data-part="close"
            class={buttonClass({ variant: 'ghost', size: 'sm', class: 'absolute end-3 top-3 size-8 min-h-0 p-0' })}
            render={(p) => (
              <button {...p}>
                <CloseIcon />
              </button>
            )}
          />
        </Show>
      </Primitive.Content>
    </>
  );
}

function Title(props: PartProps<'h2'>): Renderable {
  return <Primitive.Title {...props} class={bx('pe-8 font-heading text-lg leading-snug font-semibold', props.class)} />;
}

function Description(props: PartProps<'p'>): Renderable {
  return <Primitive.Description {...props} class={bx('-mt-2 text-quiet', props.class)} />;
}

/** What scrolls when the dialog is taller than the screen. */
function Body(props: PartProps<'div'>): Renderable {
  // The negative margin leaves room for the focus outline of a control at the edge.
  return <div {...props} class={bx('-m-1 grid min-h-0 gap-4 overflow-y-auto p-1', props.class)} />;
}

function Footer(props: PartProps<'div'>): Renderable {
  return <div {...props} class={bx('flex shrink-0 flex-wrap justify-end gap-2.5', props.class)} />;
}

/** A window over the page. The parts are those of `primitives`, plus `Body` and `Footer`. */
export const Dialog = {
  Root,
  Trigger: Primitive.Trigger as Part<'button'>,
  Content,
  Title,
  Description,
  Body,
  Footer,
  Close: Primitive.Close as Part<'button'>,
};
export type { DialogRootProps };
