import { signal } from '@brishstack/js';
import { render } from '@brishstack/web';
import { afterEach, describe, expect, test, vi } from 'vitest';
import * as ui from '../src/libraries/brishstack/index.js';

const {
  Alert,
  Badge,
  Button,
  ButtonGroup,
  Card,
  Checkbox,
  Field,
  Form,
  FormField,
  Heading,
  IconButton,
  Input,
  InputGroup,
  Kbd,
  Label,
  Link,
  NativeSelect,
  PasswordInput,
  RadioGroup,
  SearchInput,
  SegmentedControl,
  Select,
  Separator,
  Skeleton,
  Slider,
  Spinner,
  Switch,
  Text,
  Textarea,
  Toggle,
  ToggleGroup,
} = ui;

let dispose: () => void;
afterEach(() => {
  dispose();
  document.body.textContent = '';
});
const mount = (view: () => unknown) => {
  dispose = render(view as never, document.body.appendChild(document.createElement('main')));
  return document.querySelector('main')?.firstElementChild as HTMLElement;
};
const $ = <T extends HTMLElement = HTMLElement>(selector: string) => document.querySelector(selector) as T;

test.each<[string, () => unknown, string]>([
  ['Badge', () => <Badge class="mine p-9">x</Badge>, 'SPAN'],
  ['Card', () => <Card.Root class="mine p-9">x</Card.Root>, 'DIV'],
  ['Alert', () => <Alert.Root class="mine p-9">x</Alert.Root>, 'DIV'],
  ['Input', () => <Input class="mine p-9" />, 'INPUT'],
  ['Textarea', () => <Textarea class="mine p-9" />, 'TEXTAREA'],
  ['InputGroup', () => <InputGroup.Root class="mine p-9" />, 'DIV'],
  ['NativeSelect', () => <NativeSelect class="mine p-9" />, 'SPAN'],
  ['Label', () => <Label class="mine p-9">x</Label>, 'LABEL'],
  ['Field', () => <Field.Root class="mine p-9" />, 'DIV'],
  ['FormField', () => <FormField label="x" class="mine p-9" />, 'DIV'],
  ['Checkbox', () => <Checkbox class="mine p-9">x</Checkbox>, 'LABEL'],
  ['Checkbox alone', () => <Checkbox class="mine p-9" />, 'BUTTON'],
  ['Switch', () => <Switch class="mine p-9">x</Switch>, 'LABEL'],
  ['RadioGroup', () => <RadioGroup.Root class="mine p-9" />, 'DIV'],
  ['Slider', () => <Slider label="x" class="mine p-9" />, 'DIV'],
  ['Toggle', () => <Toggle class="mine p-9">x</Toggle>, 'BUTTON'],
  ['ToggleGroup', () => <ToggleGroup.Root type="single" class="mine p-9" />, 'DIV'],
  ['SegmentedControl', () => <SegmentedControl.Root class="mine p-9" />, 'DIV'],
  ['Separator', () => <Separator class="mine p-9" />, 'DIV'],
  ['Kbd', () => <Kbd class="mine p-9">x</Kbd>, 'KBD'],
  ['Spinner', () => <Spinner class="mine p-9" />, 'SPAN'],
  ['Skeleton', () => <Skeleton class="mine p-9" />, 'DIV'],
  ['Heading', () => <Heading class="mine p-9">x</Heading>, 'H2'],
  ['Text', () => <Text class="mine p-9">x</Text>, 'P'],
  [
    'Link',
    () => (
      <Link class="mine p-9" href="#">
        x
      </Link>
    ),
    'A',
  ],
  ['Form', () => <Form.Root class="mine p-9" />, 'FORM'],
  ['SearchInput', () => <SearchInput class="mine p-9" />, 'DIV'],
  ['PasswordInput', () => <PasswordInput class="mine p-9" />, 'DIV'],
  ['ButtonGroup', () => <ButtonGroup class="mine p-9" />, 'DIV'],
  ['IconButton', () => <IconButton label="x" class="mine p-9" />, 'BUTTON'],
])('%s: your class reaches the outside and wins', (_, view, tag) => {
  const el = mount(view);
  expect(el.tagName).toBe(tag);
  expect(el.classList).toContain('mine');
  expect(el.className.split(/\s+/).filter((name) => /^p[xy]?-/.test(name))).toEqual(['p-9']);
});

describe('names and roles', () => {
  test('IconButton has its label; ButtonGroup is a group', () => {
    mount(() => (
      <ButtonGroup aria-label="Edit">
        <IconButton label="Copy" />
      </ButtonGroup>
    ));
    expect($('[role=group]').getAttribute('aria-label')).toBe('Edit');
    expect($('button').getAttribute('aria-label')).toBe('Copy');
  });

  test('IconButton can be a link', () => {
    const el = mount(() => <IconButton as="a" href="/cart" label="Cart" />);
    expect([el.tagName, el.getAttribute('href'), el.hasAttribute('type')]).toEqual(['A', '/cart', false]);
  });

  test('Spinner speaks, unless the text beside it does', () => {
    mount(() => (
      <>
        <Spinner label="লোড হচ্ছে" />
        <Spinner label="" />
      </>
    ));
    const [named, silent] = document.querySelectorAll('span');
    expect([named?.getAttribute('role'), named?.getAttribute('aria-label')]).toEqual(['status', 'লোড হচ্ছে']);
    expect([silent?.hasAttribute('role'), silent?.getAttribute('aria-hidden')]).toEqual([false, 'true']);
    // Drawn, not text; and a strict Content Security Policy refuses `style` attributes.
    expect(document.querySelectorAll('span > svg[aria-hidden=true]')).toHaveLength(2);
    expect(document.querySelector('[style]')).toBeNull();
  });

  test('Alert: only danger interrupts; the icon can be changed or left out', () => {
    mount(() => (
      <>
        <Alert.Root variant="danger">a</Alert.Root>
        <Alert.Root icon={null}>b</Alert.Root>
        <Alert.Root icon={<i id="own" />}>c</Alert.Root>
      </>
    ));
    const all = [...document.querySelectorAll('main > div')];
    expect(all.map((el) => el.getAttribute('role'))).toEqual(['alert', 'status', 'status']);
    expect(all.map((el) => el.querySelectorAll('svg').length)).toEqual([1, 0, 0]);
    expect($('#own')).not.toBeNull();
  });

  test('Heading: the level is the tag, and the size can differ', () => {
    const el = mount(() => (
      <Heading level={3} size="xl">
        x
      </Heading>
    ));
    expect(el.tagName).toBe('H3');
    expect(el.className).toContain('text-3xl');
  });

  test('Link: an external one opens a new tab safely, and says so', () => {
    const el = mount(() => (
      <Link href="https://example.com" external>
        Docs
      </Link>
    )) as HTMLAnchorElement;
    expect([el.target, el.rel]).toEqual(['_blank', 'noopener noreferrer']);
    expect(el.textContent).toBe('Docs (opens in a new tab)');
  });
});

describe('fields', () => {
  test('FormField joins the label, help and error to the control', () => {
    const [error, setError] = signal<string | undefined>(undefined);
    mount(() => <FormField label="Phone" hint="optional" description="Eleven digits." error={error()} name="phone" />);
    const input = $('input');
    const described = () =>
      (input.getAttribute('aria-describedby') ?? '').split(' ').map((id) => document.getElementById(id)?.textContent);
    expect($('label').getAttribute('for')).toBe(input.id);
    expect($('label').textContent).toBe('Phone optional');
    expect(input.getAttribute('name')).toBe('phone');
    expect(described()).toEqual(['Eleven digits.']);
    setError('Enter all 11 digits.');
    expect(input.getAttribute('aria-invalid')).toBe('true');
    expect(described()).toEqual(['Eleven digits.', 'Enter all 11 digits.']);
    setError(undefined);
    expect(input.hasAttribute('aria-invalid')).toBe(false);
  });

  test.each<[string, () => unknown, string]>([
    ['Textarea', () => <FormField as={Textarea} label="Name" required />, 'textarea'],
    ['NativeSelect', () => <FormField as={NativeSelect} label="Name" required />, 'select'],
    ['SearchInput', () => <FormField as={SearchInput} label="Name" required />, 'input'],
    ['PasswordInput', () => <FormField as={PasswordInput} label="Name" required />, 'input'],
    ['InputGroup.Input', () => <FormField as={InputGroup.Input} label="Name" required />, 'input'],
  ])('FormField with %s: the label names the control itself', (_, view, selector) => {
    mount(view);
    expect($('label').getAttribute('for')).toBe($(selector).id);
    expect($<HTMLInputElement>(selector).required).toBe(true);
  });

  test('InputGroup: a press beside the text is a press on the field, but not one on a button', () => {
    mount(() => (
      <InputGroup.Root>
        <InputGroup.Addon id="unit">BDT</InputGroup.Addon>
        <InputGroup.Input aria-label="Price" />
        <Button>Max</Button>
      </InputGroup.Root>
    ));
    $('button').dispatchEvent(new MouseEvent('mousedown', { bubbles: true, cancelable: true }));
    expect(document.activeElement).not.toBe($('input'));
    $('#unit').dispatchEvent(new MouseEvent('mousedown', { bubbles: true, cancelable: true }));
    expect(document.activeElement).toBe($('input'));
  });

  test('SearchInput: the clear button is there only with text, empties it, and tells onInput', () => {
    const onInput = vi.fn((event: Event) => (event.currentTarget as HTMLInputElement).value);
    mount(() => <SearchInput aria-label="Tea" onInput={onInput} />);
    const input = $<HTMLInputElement>('input');
    expect($('button')).toBeNull();
    input.value = 'jasmine';
    input.dispatchEvent(new Event('input', { bubbles: true }));
    expect($('button').getAttribute('aria-label')).toBe('Clear');
    $('button').click();
    expect(input.value).toBe('');
    expect(onInput.mock.results.map((r) => r.value)).toEqual(['jasmine', '']);
    expect(document.activeElement).toBe(input);
    expect($('button')).toBeNull();
  });

  test('SearchInput: a value set from outside shows the button too', () => {
    const [value, setValue] = signal('');
    mount(() => <SearchInput aria-label="Tea" value={value()} />);
    setValue('assam');
    expect($('button')).not.toBeNull();
    setValue('');
    expect($('button')).toBeNull();
  });

  test('PasswordInput: shows and hides, keeps the text, and cannot be made visible by a `type`', () => {
    mount(() => <PasswordInput aria-label="Password" autocomplete="new-password" {...({ type: 'text' } as object)} />);
    const input = $<HTMLInputElement>('input');
    input.value = 'secret';
    expect([input.type, input.autocomplete]).toEqual(['password', 'new-password']);
    $('button').click();
    expect([$<HTMLInputElement>('input').type, $<HTMLInputElement>('input').value]).toEqual(['text', 'secret']);
    expect($('button').getAttribute('aria-label')).toBe('Hide password');
    $('button').click();
    expect(input.type).toBe('password');
  });

  test('PasswordInput: the strength is said in words, and typing survives it appearing', () => {
    const [strength, setStrength] = signal<{ score: 0 | 1 | 2 | 3 | 4; text: string } | undefined>(undefined);
    mount(() => <PasswordInput aria-label="Password" strength={strength()} />);
    const input = $<HTMLInputElement>('input');
    input.value = 'abc';
    input.focus();
    setStrength({ score: 1, text: 'Too short.' });
    expect($('[aria-live]').textContent).toBe('Too short.');
    expect(document.activeElement).toBe($('input'));
    expect($<HTMLInputElement>('input').value).toBe('abc');
    expect(document.querySelectorAll('.bg-danger-text')).toHaveLength(1);
    setStrength({ score: 4, text: 'Strong.' });
    expect(document.querySelectorAll('.bg-success-text')).toHaveLength(4);
  });
});

describe('choices', () => {
  test('Checkbox and Switch: the text is the label, pressing it changes the state, and a form gets it', () => {
    const onChecked = vi.fn();
    mount(() => (
      <form>
        <Checkbox name="wrap" onCheckedChange={onChecked}>
          Gift wrap
        </Checkbox>
        <Switch name="news" defaultChecked>
          Order updates
        </Switch>
      </form>
    ));
    const data = () => [...new FormData($<HTMLFormElement>('form')).keys()];
    expect(data()).toEqual(['news']);
    ($('label span:last-of-type') as HTMLElement).click();
    expect(onChecked.mock.calls).toEqual([[true]]);
    expect(data()).toEqual(['wrap', 'news']);
    expect($('[role=checkbox]').closest('label')?.textContent).toBe('Gift wrap');
  });

  test('Checkbox: the state from outside is followed, mixed too', () => {
    const [checked, setChecked] = signal<boolean | 'indeterminate'>(false);
    mount(() => <Checkbox checked={checked()}>All</Checkbox>);
    const state = () => $('[role=checkbox]').getAttribute('aria-checked');
    expect([state(), document.querySelectorAll('svg').length]).toEqual(['false', 0]);
    setChecked('indeterminate');
    expect([state(), document.querySelectorAll('svg').length]).toEqual(['mixed', 2]);
    setChecked(true);
    expect(state()).toBe('true');
  });

  test('RadioGroup and SegmentedControl: one is chosen, and it says so', () => {
    const onValue = vi.fn();
    mount(() => (
      <>
        <RadioGroup.Root aria-label="Delivery" defaultValue="home">
          <RadioGroup.Item value="home" description="2 to 3 days">
            Home delivery
          </RadioGroup.Item>
          <RadioGroup.Item value="shop" plain>
            Pick up
          </RadioGroup.Item>
        </RadioGroup.Root>
        <SegmentedControl.Root aria-label="Range" defaultValue="day" onValueChange={onValue}>
          <SegmentedControl.Item value="day">Day</SegmentedControl.Item>
          <SegmentedControl.Item value="week">Week</SegmentedControl.Item>
        </SegmentedControl.Root>
      </>
    ));
    const radios = [...document.querySelectorAll<HTMLElement>('[role=radio]')];
    expect(radios.map((el) => el.getAttribute('aria-checked'))).toEqual(['true', 'false', 'true', 'false']);
    radios[3]?.click();
    expect(onValue).toHaveBeenCalledWith('week');
    expect(radios[3]?.dataset.state).toBe('checked');
  });

  test('Toggle and ToggleGroup', () => {
    mount(() => (
      <>
        <Toggle aria-label="Bold" size="sm" />
        <ToggleGroup.Root type="multiple" aria-label="Style">
          <ToggleGroup.Item value="b">B</ToggleGroup.Item>
          <ToggleGroup.Item value="i">I</ToggleGroup.Item>
        </ToggleGroup.Root>
      </>
    ));
    const buttons = [...document.querySelectorAll('button')];
    for (const button of buttons) button.click();
    expect(buttons.map((b) => b.getAttribute('aria-pressed'))).toEqual(['true', 'true', 'true']);
  });

  test('Slider: one named handle for each value', () => {
    mount(() => <Slider label={['Lowest price', 'Highest price']} defaultValue={[220, 680]} max={1000} />);
    const handles = [...document.querySelectorAll('[role=slider]')];
    expect(handles.map((h) => [h.getAttribute('aria-label'), h.getAttribute('aria-valuenow')])).toEqual([
      ['Lowest price', '220'],
      ['Highest price', '680'],
    ]);
  });
});

test('Select sits in a FormField by its trigger', () => {
  mount(() => (
    <Select.Root>
      <FormField as={Select.Trigger} label="Roast" />
    </Select.Root>
  ));
  expect($('label').getAttribute('for')).toBe($('[role=combobox]').id);
});
