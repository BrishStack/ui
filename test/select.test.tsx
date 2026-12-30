import { render } from '@brishstack/web';
import { afterEach, expect, test, vi } from 'vitest';
import { Select } from '../src/libraries/brishstack/select/index.js';
import { ThemeScope } from '../src/libraries/brishstack/theme-scope/index.js';

let dispose: () => void;
afterEach(() => {
  dispose();
  document.body.textContent = '';
});
const mount = (view: () => unknown) => {
  dispose = render(view as never, document.body.appendChild(document.createElement('div')));
};
const $ = (selector: string) => document.querySelector(selector) as HTMLElement;
const Roast = (props: Record<string, unknown>) => (
  <Select.Root {...props}>
    <Select.Trigger aria-label="Roast" placeholder="Pick a roast" />
    <Select.Content>
      <Select.Item value="light">Light</Select.Item>
      <Select.Item value="dark">Dark</Select.Item>
      <Select.Item value="none" disabled>
        Sold out
      </Select.Item>
    </Select.Content>
  </Select.Root>
);

test('the trigger shows the placeholder, then the chosen text, and an arrow', () => {
  const onValueChange = vi.fn();
  mount(() => <Roast onValueChange={onValueChange} />);
  expect($('[role=combobox]').textContent).toBe('Pick a roast');
  expect($('[role=combobox] svg')).not.toBeNull();
  $('[role=combobox]').click();
  $('[role=option]:nth-child(2)').click();
  expect(onValueChange).toHaveBeenCalledWith('dark');
  expect($('[role=combobox]').textContent).toBe('Dark');
});

test('only the chosen option has a visible check, and the text alone names it', async () => {
  mount(() => <Roast defaultValue="dark" />);
  await new Promise((r) => setTimeout(r));
  $('[role=combobox]').click();
  const [light, dark] = [...document.querySelectorAll('[role=option]')];
  expect(light?.getAttribute('data-state')).toBe('unchecked');
  expect(dark?.getAttribute('data-state')).toBe('checked');
  expect(dark?.querySelector('svg')?.getAttribute('aria-hidden')).toBe('true');
  expect(dark?.textContent).toBe('Dark');
});

test('class reaches each part, and the list keeps the theme it was opened from', () => {
  mount(() => (
    <ThemeScope class="brand">
      <Select.Root defaultOpen>
        <Select.Trigger aria-label="Size" class="w-40" />
        <Select.Content class="shadow-none">
          <Select.Item value="s" class="py-4">
            Small
          </Select.Item>
        </Select.Content>
      </Select.Root>
    </ThemeScope>
  ));
  expect($('[role=combobox]').className).toContain('w-40');
  expect($('[role=combobox]').className).not.toContain('w-full');
  expect($('[role=listbox]').className).toContain('shadow-none');
  expect($('[role=listbox]').closest('.brand')).not.toBeNull();
  expect($('[role=option]').className).toContain('py-4');
});
