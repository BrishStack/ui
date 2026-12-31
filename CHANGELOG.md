# @brishstack/ui

## 0.1.2

### Patch Changes

- 1065abf: A shorter README, with the guides at https://ui.brishstack.com.

## 0.1.1

### Patch Changes

- The guide of the segmented control shows choices that stay as wide as their words. Built and tested with BrishStack's packages from npm.

## 0.1.0

### Minor Changes

- deb387f: First release: styled, accessible components on top of `@brishstack/primitives`, and `createTheme()`, which turns a main colour, a grey, status colours, sizes and corners into a readable light and dark theme. Button, Dialog, Select, ThemeScope, 29 basics and form components, 15 panels, menus and lists, 22 components for navigation and display, and 15 for numbers, dates, files, colours, commands and long lists. The `bsui` command sets up a project, changes its theme by a short code, brings a shadcn theme, and copies components to change them.
  
  Every component can be drawn on a server and taken over in the browser. The files for a server are named `brishstack-server` in `exports`; the Vite plugin of `@brishstack/compiler` takes them by itself.
