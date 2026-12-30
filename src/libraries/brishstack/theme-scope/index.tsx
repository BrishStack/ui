import { bx } from '@brishstack/css/merge';
import { type Accessor, createContext, type Renderable, splitProps, useContext } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { Polymorphic } from '@brishstack/primitives/internal';
import * as look from '../../../components/theme-scope/look.js';

const ScopeContext = createContext<Accessor<string> | undefined>(undefined);

/** The theme classes around a component, for the panels it opens elsewhere on the page. */
export function useThemeScope(): Accessor<string> {
  return useContext(ScopeContext) ?? (() => '');
}

/**
 * A part of the page with its own theme: `<ThemeScope class="dark">`, or a class made with
 * `createTheme({ selector: '.brand' })`. Dialogs, menus and lists opened inside keep that theme,
 * although they are drawn at the end of the page.
 */
export function ThemeScope(props: PartProps<'div'>): Renderable {
  const outer = useThemeScope();
  const [own, rest] = splitProps(props, ['class', 'children']);
  // Nested scopes add up, as the classes of nested elements do.
  const scope = () => [outer(), own.class].filter(Boolean).join(' ');
  return (
    <ScopeContext.Provider value={scope}>
      <Polymorphic tag="div" {...rest} class={bx(look.root, own.class)}>
        {own.children}
      </Polymorphic>
    </ScopeContext.Provider>
  );
}
