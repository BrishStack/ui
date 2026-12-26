# Theme builder

A page to try the theme values of `@brishstack/ui` on real components, and to take the result along. It is not in the npm package.

| Command, in the folder above | What it does |
| --- | --- |
| `npm run builder` | shows it at http://127.0.0.1:4410 and follows your changes |
| `npm run builder:build` | writes the finished page to `builder/dist` |
| `npm run builder:preview` | shows that finished page, at the same address |
| `npm run builder:test` | builds it and tries it in Chromium, Firefox and WebKit. `-- -t firefox` for only one |

`npm test` checks the logic, in `test/builder`.

## What is where

| File | What is in it |
| --- | --- |
| `look.ts` | what a person can choose, and its way to a theme code and back |
| `measures.ts` | the numbers, in `rem`, `px` and `em`, and the ready-made steps |
| `history.ts`, `state.ts` | undo and redo, and what the page knows, also the code in the address |
| `kept.ts` | what this browser keeps between two visits |
| `pace.ts` | when the address is written: at once, but never so often that Safari refuses |
| `choices.tsx`, `measure.tsx`, `take.tsx` | the tools: colours and fonts, sliders, "Use this theme" |
| `frame.tsx`, `preview.tsx`, `screens.tsx` | the frame, the page in it, and the made-up shop it shows |
| `components.tsx`, `component-list.ts` | the view of all components, and which they are, in groups. It is loaded when it is first shown |
| `states.tsx` | the view of all states, side by side. It is loaded when it is first shown |
| `draw-states.ts` | lets the components' own rules for hover and focus also draw a part that has `data-look` |
| `examples.ts` | takes the first live example out of each guide in `docs/`, for that view |
| `words.ts`, `shop-words.ts` | the words of the page, and those of the shop in four languages |
| `google-fonts.ts`, `fonts.ts`, `fonts.mjs` | the fonts of the menu, and the script that copies their files |

## Good to know

- The last theme, the locks, and the view, width, language and mode of the preview are kept in this browser (`localStorage`), nowhere else. A theme from a link is kept only once a person changes it. The page asks nothing of any other place. It must be served from the root of its address.
- To add a font: its `@fontsource` package as a development dependency, a line in `google-fonts.ts`, and the same list at the end of `src/theme/fonts.ts`.
- A new component needs a guide with a live example, and its name in `component-list.ts`. A test fails until it has both. To change an example, change the guide.
- In States, the parts under Normal are real. The others are pictures: `inert`, so the keyboard and a screen reader pass them by. A state that a part does not have is a dash. There is no column for "pressed", as no part has a look of its own then; a test fails once one does.
- The examples of States and Components are in English only. In Arabic they are laid out from right to left.
- The links to the guides go to the public repository. `GUIDES` in `component-list.ts` is the one place to change that.
