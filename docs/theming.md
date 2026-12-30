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
| `panelRadius` | roundness of dialogs, menus and cards, in pixels | follows `radius` |
| `rowRadius` | roundness of the rows in a menu or list, in pixels | follows `radius` |
| `corner` | pixels; the same as `radius` makes every corner round | `2` |
| `size` | height of a control, in pixels | `38` |
| `smallSize`, `largeSize` | height of small and large buttons, in pixels | follow `size` |
| `unit` | `'rem'`, `'px'` or `'em'`, see [below](#units) | `'rem'` |
| `font`, `headingFont` | a CSS font list | the device's font |
| `values` | `{ light: { … }, dark: { … } }`, colours set by hand | |
| `selector` | theme only what it matches, such as `.brand`; `':root'` for [a running app](#while-the-app-runs) | the whole page |

The pointed corner is never rounder than the part it is on. Round parts, such as a radio button and a switch, have it too.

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

## While the app runs

The CSS above has `@theme` in it, for the build. When people choose a colour in your app, give `selector: ':root'`. Then it is plain CSS that a browser knows:

```ts
const style = document.head.appendChild(document.createElement('style'));

export async function setColour(color: string) {
  // It is only fetched when someone chooses a colour.
  const { createTheme } = await import('@brishstack/ui/theme');
  style.textContent = createTheme({ color, selector: ':root' }).css;
}
```

Keep the text in `localStorage`, and the next visit starts with it.

## Units

Sizes and corners are always numbers in pixels, as they are at the usual text size of 16. `unit` says what they become in the stylesheet:

| `unit` | `38` becomes | Grows with |
| --- | --- | --- |
| `'rem'` | `2.375rem` | the text size a person has set |
| `'px'` | `38px` | nothing |
| `'em'` | `2.7143em` | the text of the part itself, and so also with the text size a person has set |

With `em`, `<Button class="text-xl">` gets higher and rounder with its text. The numbers fit the usual text of each part, so nothing else changes much: corners differ by about a pixel, or by 2 in PinInput, which has large text. On a phone the text in a field is larger, so there a field is about 5 pixels higher than a button.

With `rem` and `em`, a control stays at least 24 pixels high when the text is small, so it is still easy to hit.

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
    <ThemeScope class="light">
      <div class="p-6">
        <Roast />
      </div>
    </ThemeScope>
    <ThemeScope class="dark">
      <div class="p-6">
        <Roast />
      </div>
    </ThemeScope>
  </>
);
```

Give it `dark`, `light`, or the class of a theme made with `selector`. That part then has the theme's colours, shape and `font`. Dialogs and lists opened inside get the same classes, and so keep that theme, although the browser draws them at the end of the page. A plain `<div class="dark">` cannot do that.

So give it only the classes of the theme. Padding, columns and the like would reach those dialogs too: put them on an element inside.
