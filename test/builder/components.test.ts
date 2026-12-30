import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { expect, test } from 'vitest';
import { fits, groups, nameOf } from '../../builder/component-list.js';
import { exampleIn } from '../../builder/examples.js';

const root = new URL('../../', import.meta.url);
/** What is there and is not a component to look at. */
const others = ['internal', 'theme-scope'];
const listed = Object.values(groups).flat();
const guide = (component: string) => readFileSync(new URL(`docs/${component}.md`, root), 'utf8');

test('the view has every component of `src`, once', () => {
  const folders = readdirSync(new URL('src/libraries/brishstack', root), { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name);
  for (const other of others) expect(folders).toContain(other);
  expect([...listed].sort()).toEqual(folders.filter((name) => !others.includes(name)).sort());
});

test.each(listed)('%s has a guide of its name, with an example to use', (component) => {
  expect(existsSync(new URL(`docs/${component}.md`, root))).toBe(true);
  expect(guide(component).split('\n')[0]).toBe(`# ${nameOf(component)}`);
  expect(exampleIn(guide(component), component)).toMatch(/^export default /m);
});

test('the example is the first live one, and nothing around it', () => {
  const text =
    '# A\n\n```sh\nno\n```\n\n```tsx live height=20\nexport default 1;\n```\n\n```tsx live\nexport default 2;\n```\n';
  expect(exampleIn(text, 'a')).toBe('export default 1;\n');
  expect(exampleIn(text.replaceAll('\n', '\r\n'), 'a')).toBe('export default 1;\r\n');
  expect(() => exampleIn('# B\n\n```tsx\nexport default 1;\n```\n', 'b')).toThrow('b.md has no live example');
});

test('a component is found by its name, however it is written', () => {
  const found = (query: string) => listed.filter((name) => fits(name, query));
  expect(found('date picker')).toEqual(['date-picker']);
  for (const query of ['DatePicker', ' date-pick', 'DATEPICKER']) expect(found(query)).toEqual(['date-picker']);
  expect(found('menu').sort()).toEqual(['context-menu', 'dropdown-menu', 'menubar', 'navigation-menu']);
  expect(found('')).toEqual(listed);
  expect(found('  ')).toEqual(listed);
  for (const query of ['?', '.*', 'বোতাম', 'no such thing']) expect(found(query)).toEqual([]);
});
