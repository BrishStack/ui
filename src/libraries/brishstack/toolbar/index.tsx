import { bx } from '@brishstack/css/merge';
import type { Renderable } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { Toolbar as Primitive } from '@brishstack/primitives/toolbar';
import type { Part } from '../internal/part.js';
import * as look from '../../../components/toolbar/look.js';

function Root(props: Parameters<typeof Primitive.Root>[0]): Renderable {
  return <Primitive.Root {...props} class={bx(look.root, props.class)} />;
}

function ToolButton(props: PartProps<'button'>): Renderable {
  return <Primitive.Button {...props} class={bx(look.tool, props.class)} />;
}

function ToolLink(props: PartProps<'a'>): Renderable {
  return <Primitive.Link {...props} class={bx(look.tool, props.class)} />;
}

function Separator(props: PartProps<'div'>): Renderable {
  return <Primitive.Separator {...props} class={bx(look.separator, props.class)} />;
}

/** Buttons for one task, in one tab stop. Name it with `aria-label`; `aria-pressed` marks what is on. */
export const Toolbar = { Root, Button: ToolButton as Part<'button'>, Link: ToolLink as Part<'a'>, Separator };
