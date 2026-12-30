# Commands

The `bsui` command adds the theme to a project, changes it, and copies components into it.

It comes with `@brishstack/ui`. [Install the packages](https://docs.brishstack.com/start) first, then run it in the folder of your project.

| Command | Does |
| --- | --- |
| `npx bsui init` | adds the theme to your project |
| `npx bsui apply <code>` | changes the theme |
| `npx bsui import <file>` | uses a shadcn theme |
| `npx bsui add <names>` | copies components into your project |

## Start

```sh
npx bsui init
npx bsui init --preset Wtl6h3w3ZESGYE3q
```

It finds the stylesheet that imports `@brishstack/css`, or makes one, and adds the imports that are missing. The theme goes into `ui-theme.css` beside it. With more than one such stylesheet, say which: `--css src/app.css`. It does not install anything; it tells you what is missing.

## Change the theme

```sh
npx bsui apply Wtl6h3w3ZESGYE3q
```

A code looks random, but holds a whole theme: colours, shape, sizes and fonts. Nothing is stored anywhere, so it always works. Anyone with a code can read the theme in it. `apply` replaces what is between the two marks in `ui-theme.css` and keeps the rest of the file, so write your own values outside the marks, or in your own stylesheet. It also says which colours it moved, and which are hard to read.

Make a code yourself:

```js
import { encodeTheme } from '@brishstack/ui/theme';

encodeTheme({ color: 'jade' }); // 'Wtl6h3w3ZESGYE3q'
```

The same choices always give the same code, of 16 characters, also with a well known font. It has up to 6 more when `panelRadius`, `rowRadius`, `smallSize` or `largeSize` is set. Your own colours, other fonts and `values` make it longer.

`decodeTheme()` gives the choices back, for `createTheme()`. It throws on a code that is mistyped, cut or not a theme, so it is safe with one from a link.

## Bring a shadcn theme

```sh
npx bsui import globals.css
```

Run `init` first. It reads the colours, `--radius` and `--font-sans` from `:root` and `.dark`, in the newer `oklch()` or the older `221 83% 53%` form. What shadcn has no name for is worked out from its colours: coloured text, and a field border that is strong enough to see. What has no place here, such as the chart colours, is listed.

## Own a component

```sh
npx bsui add button date-picker
```

The source goes to `src/components/ui`, or to `components/ui` without a `src` folder; `--to` names another. Import it from there and change what you like.

- Each component is two files: `look.ts` has its classes, `index.tsx` draws it. For another look, change only the first.
- A copy no longer gets our fixes. For another look, `class` or the theme is often enough.
- Helpers it needs come along, in `internal`. Other components are still imported from `@brishstack/ui`, unless you copy them too.
- It asks before it replaces a file that is different, and `--yes` answers for you.
