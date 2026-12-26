# Theming

How to change the colours, shape, sizes and fonts of all components at once, or of one part of a page.

`@brishstack/ui/theme.css` is the default theme: black and white, light and dark. The page follows the visitor's device. Put `class="light"` or `class="dark"` on `<html>` to decide yourself.

## Change a value

Write your own `@theme` after ours:

```css
@import "@brishstack/css";
@import "@brishstack/ui/theme.css";

@theme { --radius-control: 0.375rem; }
```

A colour has a light and a dark value, and text on top that must stay readable. Let `createTheme()` work those out.

## Make a theme

```js
import { createTheme } from '@brishstack/ui/theme';

const theme = createTheme({ color: 'jade', grey: 'sage', radius: 12 });
theme.css; // save it, and import it after ours
```

| Option | What it takes | Default |
| --- | --- | --- |
| `color` | `'black'`, a colour name, or your own as hex or `oklch()` | `'black'` |
| `grey` | `ash`, `steel`, `heather`, `sage`, `sand` | `'ash'` |
| `status` | `{ danger, success, warning, info }`, each a colour name or your own | `chili`, `leaf`, `mango`, `cobalt` |
| `radius` | pixels | `10` |
| `corner` | pixels; the same as `radius` makes every corner round | `2` |
| `size` | height of a control, in pixels | `38` |
| `unit` | `'rem'` grows with the text size a person has set, `'px'` does not | `'rem'` |
| `font`, `headingFont` | a CSS font list | the device's font |
| `values` | `{ light: { … }, dark: { … } }`, colours set by hand | |
| `selector` | theme only what it matches, such as `.brand` | the whole page |

`radius`, `corner` and `size` are always numbers in pixels, as they are at the usual text size of 16. In the stylesheet they become `rem`: `38` is `2.375rem`. With a small text size, a control stays at least 24 pixels high, so it is still easy to hit.

The colour names: `chili`, `clay`, `mango`, `turmeric`, `moss`, `leaf`, `jade`, `lagoon`, `river`, `cobalt`, `dusk`, `iris`, `plum`, `orchid`, `lotus`.

Text stays readable, also on a button under the pointer. Your own colour in `color` or `status` is moved to the nearest shade that is, and `theme.changes` says so. Colours in `values` are never changed; `theme.warnings` lists those that are hard to read, each with a fix.

```js
import { createTheme } from '@brishstack/ui/theme';

const { changes, warnings } = createTheme({
  status: { danger: 'lotus', warning: '#ffeb3b' },
  values: { light: { quiet: '#bbb' } },
});

changes[0].message; // 'light warning: #ffeb3b became …, to stand out and keep its text readable'
warnings[0].message; // 'light: quiet on canvas is 1.9:1 and needs 4.5:1. Try ….'
```

`message` is for people. The parts of it are there too:

| In | Parts |
| --- | --- |
| a change | `mode` (`light` or `dark`), `role` (the colour's name), `from`, `to` |
| a warning | `mode`, `role`, `on` (what is behind it), `ratio`, `needs`, `fix` (a colour to use for `role`) |

A warning has no `ratio` and no `fix` when a colour could not be checked, because it is not hex or `oklch()`.

A theme also fits in a short code, to share or to use with [`bsui`](commands.md#change-the-theme).

## The colours

| Name | For |
| --- | --- |
| `canvas`, `surface`, `soft` | the page, a panel on it, a quiet fill |
| `ink`, `quiet` | text, less important text |
| `line`, `edge` | a divider, the border of a control |
| `primary`, `on-primary`, `primary-text` | the main action, the text on it, coloured text |
| `ring` | the focus outline |
| `danger`, `success`, `warning`, `info` | a status, each also with `on-…`, `…-text` and `…-soft` |

Use them in your own markup, and it follows the theme: `<p class="bg-surface text-quiet">`.

## One part of the page

```tsx live height=240
import { Select } from '@brishstack/ui/select';
import { ThemeScope } from '@brishstack/ui/theme-scope';

const Roast = () => (
  <Select.Root defaultValue="medium">
    <Select.Trigger aria-label="Roast" class="w-40" />
    <Select.Content>
      <Select.Item value="light">Light</Select.Item>
      <Select.Item value="medium">Medium</Select.Item>
    </Select.Content>
  </Select.Root>
);

export default () => (
  <>
    <ThemeScope class="light rounded-panel p-6">
      <Roast />
    </ThemeScope>
    <ThemeScope class="dark rounded-panel p-6">
      <Roast />
    </ThemeScope>
  </>
);
```

Give it `dark`, `light`, or the class of a theme made with `selector`. That part then has the theme's colours, shape and `font`. Dialogs and lists opened inside keep that theme, although the browser draws them at the end of the page. A plain `<div class="dark">` cannot do that.
