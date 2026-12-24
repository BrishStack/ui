# @brishstack/ui

Styled, accessible components for the BrishStack stack, with a theme you change in a few values.

The behaviour (focus, keyboard, screen readers, positioning) comes from [`@brishstack/primitives`](https://github.com/BrishStack/primitives), the styles from [`@brishstack/css`](https://github.com/BrishStack/css) and the icons from [`@brishstack/icons`](https://github.com/BrishStack/icons).

## Status

Under construction, and **not released**. Of the 84 planned components, 32 are ready, and ThemeScope:

| Component | Entry | Guide |
| --- | --- | --- |
| Alert | `@brishstack/ui/alert` | [docs/alert.md](docs/alert.md) |
| Badge | `@brishstack/ui/badge` | [docs/badge.md](docs/badge.md) |
| Button | `@brishstack/ui/button` | [docs/button.md](docs/button.md) |
| ButtonGroup | `@brishstack/ui/button-group` | [docs/button-group.md](docs/button-group.md) |
| Card | `@brishstack/ui/card` | [docs/card.md](docs/card.md) |
| Checkbox | `@brishstack/ui/checkbox` | [docs/checkbox.md](docs/checkbox.md) |
| Dialog | `@brishstack/ui/dialog` | [docs/dialog.md](docs/dialog.md) |
| Field | `@brishstack/ui/field` | [docs/field.md](docs/field.md) |
| Form | `@brishstack/ui/form` | [docs/form.md](docs/form.md) |
| FormField | `@brishstack/ui/form-field` | [docs/form-field.md](docs/form-field.md) |
| Heading | `@brishstack/ui/heading` | [docs/heading.md](docs/heading.md) |
| IconButton | `@brishstack/ui/icon-button` | [docs/icon-button.md](docs/icon-button.md) |
| Input | `@brishstack/ui/input` | [docs/input.md](docs/input.md) |
| InputGroup | `@brishstack/ui/input-group` | [docs/input-group.md](docs/input-group.md) |
| Kbd | `@brishstack/ui/kbd` | [docs/kbd.md](docs/kbd.md) |
| Label | `@brishstack/ui/label` | [docs/label.md](docs/label.md) |
| Link | `@brishstack/ui/link` | [docs/link.md](docs/link.md) |
| NativeSelect | `@brishstack/ui/native-select` | [docs/native-select.md](docs/native-select.md) |
| PasswordInput | `@brishstack/ui/password-input` | [docs/password-input.md](docs/password-input.md) |
| RadioGroup | `@brishstack/ui/radio-group` | [docs/radio-group.md](docs/radio-group.md) |
| SearchInput | `@brishstack/ui/search-input` | [docs/search-input.md](docs/search-input.md) |
| SegmentedControl | `@brishstack/ui/segmented-control` | [docs/segmented-control.md](docs/segmented-control.md) |
| Select | `@brishstack/ui/select` | [docs/select.md](docs/select.md) |
| Separator | `@brishstack/ui/separator` | [docs/separator.md](docs/separator.md) |
| Skeleton | `@brishstack/ui/skeleton` | [docs/skeleton.md](docs/skeleton.md) |
| Slider | `@brishstack/ui/slider` | [docs/slider.md](docs/slider.md) |
| Spinner | `@brishstack/ui/spinner` | [docs/spinner.md](docs/spinner.md) |
| Switch | `@brishstack/ui/switch` | [docs/switch.md](docs/switch.md) |
| Text | `@brishstack/ui/text` | [docs/text.md](docs/text.md) |
| Textarea | `@brishstack/ui/textarea` | [docs/textarea.md](docs/textarea.md) |
| Toggle | `@brishstack/ui/toggle` | [docs/toggle.md](docs/toggle.md) |
| ToggleGroup | `@brishstack/ui/toggle-group` | [docs/toggle-group.md](docs/toggle-group.md) |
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
