import { Button } from '../src/libraries/brishstack/button/index.js';
import { Dialog } from '../src/libraries/brishstack/dialog/index.js';
import { createTheme, type ThemeValues } from '../src/theme/index.js';

// Checked by `npm run typecheck`: each line below must be an error, or the comment above it is one.
export const typeErrors = () => [
  // @ts-expect-error not a variant
  <Button variant="loud">x</Button>,
  // @ts-expect-error a button has no href
  <Button href="/shop">x</Button>,
  // @ts-expect-error not a variant, reached through `as`
  <Dialog.Trigger as={Button} variant="loud" />,
  <Button onClick={(event) => event.clientX}>the event is typed</Button>,
];

const { changes, warnings } = createTheme({ status: { danger: 'lotus', info: '#c98a00' } });
export const parts: [mode: 'light' | 'dark', role: keyof ThemeValues, text: string][] = [
  ...changes.map((c): [typeof c.mode, typeof c.role, string] => [c.mode, c.role, c.from + c.to + c.message]),
  ...warnings.map((w): [typeof w.mode, typeof w.on, string] => [w.mode, w.on, w.message]),
];
createTheme({ unit: 'em', panelRadius: 4, rowRadius: 2, smallSize: 28, largeSize: 52 });
// @ts-expect-error not a unit
createTheme({ unit: 'pt' });
// @ts-expect-error not a status
createTheme({ status: { error: 'chili' } });
// @ts-expect-error a value that could not be checked has no fix
export const fix: string | undefined = warnings[0]?.fix.trim();
