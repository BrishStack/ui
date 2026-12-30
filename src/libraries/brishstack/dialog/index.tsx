import { bx, type VariantProps } from '@brishstack/css/merge';
import { mergeProps, type Renderable, splitProps } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { type DialogRootProps, Dialog as Primitive } from '@brishstack/primitives/dialog';
import type { Part } from '../internal/part.js';
import { Window, type WindowProps } from '../internal/window.js';
import * as look from '../../../components/dialog/look.js';

function Root(props: DialogRootProps): Renderable {
  const labels = { labels: { close: 'Close' } };
  return <Primitive.Root {...mergeProps(labels, props)} />;
}

export type DialogContentProps = WindowProps & Omit<VariantProps<typeof look.choices>, 'class' | 'className'>;

/** The dialog over its backdrop. A long `Body` scrolls while the title and the footer stay. */
function Content(props: DialogContentProps): Renderable {
  const [own, rest] = splitProps(props, ['size', 'class']);
  return <Window {...rest} class={look.contentClass({ size: own.size, class: own.class })} />;
}

function Title(props: PartProps<'h2'>): Renderable {
  return <Primitive.Title {...props} class={bx(look.title, props.class)} />;
}

function Description(props: PartProps<'p'>): Renderable {
  return <Primitive.Description {...props} class={bx(look.description, props.class)} />;
}

/** What scrolls when the dialog is taller than the screen. */
function Body(props: PartProps<'div'>): Renderable {
  return <div {...props} class={bx(look.body, props.class)} />;
}

function Footer(props: PartProps<'div'>): Renderable {
  return <div {...props} class={bx(look.footer, props.class)} />;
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
