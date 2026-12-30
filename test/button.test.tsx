import { signal } from '@brishstack/js';
import { render } from '@brishstack/web';
import { afterEach, expect, test, vi } from 'vitest';
import { Button } from '../src/libraries/brishstack/button/index.js';

let dispose: () => void;
afterEach(() => {
  dispose();
  document.body.textContent = '';
});
const mount = (view: () => unknown) => {
  dispose = render(view as never, document.body.appendChild(document.createElement('div')));
  return document.querySelector('button, a') as HTMLElement;
};

test('is an outline button that does not submit a form by surprise', () => {
  const el = mount(() => <Button>Save</Button>);
  expect(el.getAttribute('type')).toBe('button');
  expect(el.classList).toContain('btn-outline');
  expect(el.textContent).toBe('Save');
});

test('keeps a type you set, and passes other props on', () => {
  const el = mount(() => (
    <Button type="submit" id="go" aria-describedby="x" disabled>
      Save
    </Button>
  )) as HTMLButtonElement;
  expect([el.type, el.id, el.disabled, el.getAttribute('aria-describedby')]).toEqual(['submit', 'go', true, 'x']);
});

test('variant, size and class can change while it is on the page, and class wins', () => {
  const [danger, setDanger] = signal(false);
  const el = mount(() => (
    <Button variant={danger() ? 'danger' : 'primary'} size="sm" class="bg-brand px-9">
      Go
    </Button>
  ));
  expect(el.classList).toContain('btn-primary');
  expect(el.className).toContain('px-9');
  expect(el.className).not.toMatch(/\bpx-3\b/);
  setDanger(true);
  expect(el.classList).toContain('btn-danger');
  expect(el.classList).not.toContain('btn-primary');
});

test('loading: says it is busy, keeps its label and focus, and ignores presses', () => {
  const onClick = vi.fn();
  const [loading, setLoading] = signal(true);
  const el = mount(() => (
    <Button loading={loading()} onClick={onClick}>
      Save
    </Button>
  ));
  expect(el.getAttribute('aria-busy')).toBe('true');
  expect(el.getAttribute('aria-disabled')).toBe('true');
  expect(el.hasAttribute('disabled')).toBe(false);
  expect(el.querySelector('[data-part=spinner]')).not.toBeNull();
  expect(el.textContent).toBe('Save');
  el.click();
  expect(onClick).not.toHaveBeenCalled();
  setLoading(false);
  expect(el.hasAttribute('aria-busy')).toBe(false);
  expect(el.querySelector('[data-part=spinner]')).toBeNull();
  el.click();
  expect(onClick).toHaveBeenCalledOnce();
});

test('loading: a submit button does not submit', () => {
  const onSubmit = vi.fn((event: Event) => event.preventDefault());
  const el = mount(() => (
    <form onSubmit={onSubmit}>
      <Button type="submit" loading>
        Save
      </Button>
    </form>
  ));
  el.click();
  expect(onSubmit).not.toHaveBeenCalled();
});

test('as: a link looks like a button and has no button type', () => {
  const el = mount(() => (
    <Button as="a" href="/shop" variant="primary">
      Shop
    </Button>
  ));
  expect(el.localName).toBe('a');
  expect(el.getAttribute('href')).toBe('/shop');
  expect(el.hasAttribute('type')).toBe(false);
  expect(el.classList).toContain('btn-primary');
});
