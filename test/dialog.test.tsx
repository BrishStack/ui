import { render } from '@brishstack/web';
import { afterEach, expect, test } from 'vitest';
import { Button } from '../src/libraries/brishstack/button/index.js';
import { Dialog } from '../src/libraries/brishstack/dialog/index.js';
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
const Example = (props: { content?: Record<string, unknown>; root?: Record<string, unknown> }) => (
  <Dialog.Root {...props.root}>
    <Dialog.Trigger as={Button} variant="danger">
      Delete account
    </Dialog.Trigger>
    <Dialog.Content {...props.content}>
      <Dialog.Title>Delete your account?</Dialog.Title>
      <Dialog.Description>This cannot be undone.</Dialog.Description>
      <Dialog.Body>
        <input aria-label="Name" />
      </Dialog.Body>
      <Dialog.Footer>
        <Dialog.Close as={Button} variant="primary" size="sm">
          Delete
        </Dialog.Close>
      </Dialog.Footer>
    </Dialog.Content>
  </Dialog.Root>
);

test('the trigger takes the look of Button, with its variant', () => {
  mount(() => <Example />);
  expect($('button').classList).toContain('btn-danger');
  expect($('button').getAttribute('aria-haspopup')).toBe('dialog');
  expect($('button').getAttribute('type')).toBe('button');
});

test('Content brings its backdrop and a named close button, last in the tab order', () => {
  mount(() => <Example />);
  $('button').click();
  const dialog = $('[role=dialog]');
  expect($('[data-part=overlay]')).not.toBeNull();
  const buttons = [...dialog.querySelectorAll('button')];
  expect(buttons.at(-1)?.getAttribute('aria-label')).toBe('Close');
  expect(document.activeElement?.getAttribute('aria-label')).toBe('Name');
  buttons.at(-1)?.click();
  expect($('[role=dialog]')).toBeNull();
});

test('the close button can be renamed or left out', () => {
  mount(() => (
    <>
      <Example root={{ defaultOpen: true, labels: { close: 'বন্ধ করুন' } }} />
    </>
  ));
  expect($('[role=dialog] [data-part=close]').getAttribute('aria-label')).toBe('বন্ধ করুন');
  dispose();
  document.body.textContent = '';
  mount(() => <Example root={{ defaultOpen: true }} content={{ closeButton: false }} />);
  expect($('[role=dialog] [data-part=close]')).toBeNull();
});

test('size and class change the box', () => {
  mount(() => <Example root={{ defaultOpen: true }} content={{ size: 'lg', class: 'p-10' }} />);
  const { className } = $('[role=dialog]');
  expect(className).toContain('max-w-2xl');
  expect(className).toContain('p-10');
  expect(className).not.toMatch(/\bp-5\b/);
});

test('a dialog opened inside a ThemeScope keeps its theme', () => {
  mount(() => (
    <ThemeScope class="dark brand">
      <Example root={{ defaultOpen: true }} />
    </ThemeScope>
  ));
  for (const part of [$('[role=dialog]'), $('[data-part=overlay]')]) expect(part.closest('.dark.brand')).not.toBeNull();
  expect($('[role=dialog]').closest('[data-bs-portal]')).not.toBeNull();
});
