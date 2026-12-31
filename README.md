<img src="https://raw.githubusercontent.com/BrishStack/ui/main/logo/ui-icon.svg" alt="" width="72" height="72">

# @brishstack/ui

84 finished, accessible components for BrishStack apps, with a theme you change in a few values.

[![npm version](https://img.shields.io/npm/v/@brishstack/ui)](https://www.npmjs.com/package/@brishstack/ui)
[![Checks](https://github.com/BrishStack/ui/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/BrishStack/ui/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/npm/l/@brishstack/ui)](https://github.com/BrishStack/ui/blob/main/LICENSE)

[Documentation](https://ui.brishstack.com) · [Get started](https://ui.brishstack.com/docs/start) · [All components](https://ui.brishstack.com/docs/components) · [Theme Builder](https://ui.brishstack.com/builder/)

- **Complete.** Forms, dates, menus, windows, tables, messages, navigation and layout.
- **A few values change everything.** Main colour, corners, size, font, light and dark: try it in the [Theme Builder](https://ui.brishstack.com/builder/).
- **Yours to change.** Every part takes your classes, and `npx bsui add` copies a component into your project.
- **Accessible.** Keyboard, focus and roles come from [`@brishstack/primitives`](https://primitives.brishstack.com), and every component passes the automatic check of axe.
- **Only what you use** is in the finished page.

## Install

```sh
npm install @brishstack/ui
npm install --save-dev @brishstack/compiler vite
```

pnpm and Yarn want the packages named that your own code imports: see [Start](https://ui.brishstack.com/docs/start). Then:

```ts
// vite.config.ts
import brishstack from '@brishstack/compiler/vite';
import { brishstackCss } from '@brishstack/css/vite';
import { defineConfig } from 'vite';

export default defineConfig({ plugins: [brishstackCss(), brishstack()] });
```

```css
/* src/app.css */
@import "@brishstack/css";
@import "@brishstack/ui/theme.css";
```

## Use

```tsx
import { Button } from '@brishstack/ui/button';

export const Actions = (props: { save: () => void }) => (
  <Button variant="primary" onClick={props.save}>Save changes</Button>
);
```

Every component has an import of its own: `@brishstack/ui/` and its name.

## Guides

- [Themes](https://ui.brishstack.com/docs/theming), [changing a component](https://ui.brishstack.com/docs/changing) and [the `bsui` command](https://ui.brishstack.com/docs/commands)
- [Build a form](https://ui.brishstack.com/docs/build-a-form), [layouts](https://ui.brishstack.com/docs/layouts) and [ready blocks](https://ui.brishstack.com/docs/blocks)
- [On a server](https://ui.brishstack.com/docs/server)

Not a BrishStack app? [`@brishstack/primitives`](https://primitives.brishstack.com) has the behaviour for React, Preact, Vue, Solid, Svelte and Angular.

## Status

Version `0.x`: the API can still change in a minor release, and the [changelog](https://github.com/BrishStack/ui/blob/main/CHANGELOG.md) says how. Every change is tested in Chromium, Firefox and WebKit. Screen readers and real touch devices have not been tried by hand yet. See [versions](https://github.com/BrishStack/.github/blob/main/VERSIONING.md) and [compatibility](https://github.com/BrishStack/.github/blob/main/COMPATIBILITY.md).

## Help and contributing

- Questions, problems and ideas: [how to get help](https://github.com/BrishStack/.github/blob/main/SUPPORT.md)
- Security problems: [report them in private](https://github.com/BrishStack/.github/blob/main/SECURITY.md)
- Changes: [how to contribute](https://github.com/BrishStack/.github/blob/main/CONTRIBUTING.md)

## License

[MIT](https://github.com/BrishStack/ui/blob/main/LICENSE)
