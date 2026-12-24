# @brishstack/ui

Styled, accessible components for the BrishStack stack, with a theme you change in a few values.

The behaviour (focus, keyboard, screen readers, positioning) comes from [`@brishstack/primitives`](https://github.com/BrishStack/primitives), the styles from [`@brishstack/css`](https://github.com/BrishStack/css) and the icons from [`@brishstack/icons`](https://github.com/BrishStack/icons).

## Status

Under construction, and **not released**. Of the 84 planned components, these are ready:

| Component | Entry | Guide |
| --- | --- | --- |
| Button | `@brishstack/ui/button` | [docs/button.md](docs/button.md) |
| Dialog | `@brishstack/ui/dialog` | [docs/dialog.md](docs/dialog.md) |
| Select | `@brishstack/ui/select` | [docs/select.md](docs/select.md) |
| ThemeScope | `@brishstack/ui/theme-scope` | [docs/theming.md](docs/theming.md#one-part-of-the-page) |

`createTheme()` is in `@brishstack/ui/theme`: see [docs/theming.md](docs/theming.md).

## Install

```sh
npm install @brishstack/ui @brishstack/primitives @brishstack/icons @brishstack/css @brishstack/js @brishstack/web @brishstack/signals
```

Load the theme after `@brishstack/css`, and build with its Vite plugin or its `bscss` command:

```css
@import "@brishstack/css";
@import "@brishstack/ui/theme.css";
```

```tsx
import { Button } from '@brishstack/ui/button';

<Button variant="primary" onClick={save}>Save changes</Button>;
```

## How it looks

One corner is pointed where it means something: a control you can press, the option that is chosen, and the corner of a panel nearest to what opened it. Everything else is round. Black and white by default, light and dark.

## Change anything

- **The theme:** set a value in your own `@theme`, or make a whole theme with `createTheme()`.
- **One component:** every part takes `class`, and your class wins over ours: `<Button class="px-9">`.
- **The element:** `as` renders another tag or component, with its own props: `<Dialog.Trigger as={Button} variant="danger">`.

## Licence

[MIT](LICENSE)
