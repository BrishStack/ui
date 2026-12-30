import { signal } from '@brishstack/js';
import { render } from '@brishstack/web';
import { afterEach, expect, test, vi } from 'vitest';
import {
  Calendar,
  Carousel,
  ColorPicker,
  Command,
  CommandDialog,
  DateField,
  DatePicker,
  DateRangePicker,
  DateTimePicker,
  FileUpload,
  FormField,
  MultiSelect,
  NumberInput,
  PinInput,
  TagsInput,
  TimeField,
  VirtualList,
} from '../src/libraries/brishstack/index.js';

let dispose: () => void;
afterEach(() => {
  dispose();
  document.body.textContent = '';
});
const mount = (view: () => unknown) => {
  dispose = render(view as never, document.body.appendChild(document.createElement('div')));
};
const $ = (selector: string) => document.querySelector(selector) as HTMLElement;
const all = (selector: string) => [...document.querySelectorAll<HTMLElement>(selector)];
const type = (el: HTMLElement, text: string) => {
  for (const data of text) el.dispatchEvent(new InputEvent('input', { data, inputType: 'insertText', bubbles: true }));
};
const fill = (el: HTMLElement, text: string) => {
  (el as HTMLInputElement).value = text;
  el.dispatchEvent(new InputEvent('input', { bubbles: true }));
};
const date = (day: number) => ({ year: 2026, month: 12, day });
const part = (name: string, at = 0) => all(`[data-segment=${name}]`)[at] as HTMLElement;
const formData = () => Object.fromEntries(new FormData($('form') as HTMLFormElement));

test('NumberInput: the buttons have names, and other props reach the input', () => {
  const onValueChange = vi.fn();
  mount(() => <NumberInput aria-label="Packs" defaultValue={2} max={3} onValueChange={onValueChange} class="mine" />);
  expect($('input').getAttribute('aria-label')).toBe('Packs');
  const more = $('[aria-label=Increase]');
  more.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, button: 0 }));
  more.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, button: 0 }));
  more.click();
  expect(onValueChange).toHaveBeenLastCalledWith(3);
  expect($('.mine').contains($('input'))).toBe(true);
});

test('PinInput makes its boxes and names them, in your words too', () => {
  mount(() => <PinInput length={4} aria-label="Code" labels={{ digit: (n) => `সংখ্যা ${n}` }} />);
  expect(all('input').map((el) => el.getAttribute('aria-label'))).toEqual(['সংখ্যা 1', 'সংখ্যা 2', 'সংখ্যা 3', 'সংখ্যা 4']);
  expect($('[role=group]').getAttribute('aria-label')).toBe('Code');
});

test('TagsInput adds, and each remove button says what it removes', () => {
  mount(() => <TagsInput aria-label="Tags" defaultValue={['Assam']} />);
  fill($('input'), 'Green,');
  expect(all('button').map((b) => b.getAttribute('aria-label'))).toEqual(['Remove Assam', 'Remove Green']);
  $('button').click();
  expect(all('button').length).toBe(1);
});

test('a field with several inputs is named by its label, and a press on the label goes to the first', () => {
  mount(() => (
    <FormField as={DateField} label="Born" description="As in your passport." error="Too young." locale="en-GB" />
  ));
  const group = $('[role=group]');
  const label = $('label');
  expect(group.getAttribute('aria-labelledby')).toBe(label.id);
  expect(label.id).not.toBe('');
  expect(group.getAttribute('aria-describedby')?.split(' ').length).toBe(2);
  label.click();
  expect(document.activeElement).toBe(part('day'));
});

test('DateField and TimeField report whole values', () => {
  const [onDate, onTime] = [vi.fn(), vi.fn()];
  mount(() => (
    <>
      <DateField aria-label="Due" locale="en-GB" onValueChange={onDate} />
      <TimeField aria-label="At" locale="en-GB" onValueChange={onTime} />
    </>
  ));
  type(part('day'), '24');
  type(part('month'), '12');
  type(part('year'), '2026');
  expect(onDate).toHaveBeenLastCalledWith(date(24));
  type(part('hour'), '16');
  type(part('minute'), '30');
  expect(onTime).toHaveBeenLastCalledWith({ hour: 16, minute: 30, second: 0 });
});

test('Calendar chooses a day, and its arrows have names', () => {
  const onValueChange = vi.fn();
  mount(() => <Calendar locale="en-GB" defaultValue={date(14)} onValueChange={onValueChange} />);
  $('[data-date="2026-12-17"]').click();
  expect(onValueChange).toHaveBeenCalledWith(date(17));
  $('[aria-label="Next month"]').click();
  expect($('[aria-live]').textContent).toBe('January 2027');
});

test('DatePicker: typed or chosen, one value, and it closes after choosing', async () => {
  const onValueChange = vi.fn();
  mount(() => (
    <form>
      <DatePicker aria-label="Due" name="due" locale="en-GB" defaultValue={date(14)} onValueChange={onValueChange} />
    </form>
  ));
  expect(formData()).toEqual({ due: '2026-12-14' });
  $('[aria-label="Choose from a calendar"]').click();
  expect($('[role=dialog]').getAttribute('aria-label')).toBe('Due');
  $('[data-date="2026-12-17"]').click();
  expect(onValueChange).toHaveBeenLastCalledWith(date(17));
  expect(formData()).toEqual({ due: '2026-12-17' });
  await expect.poll(() => $('[role=dialog]')).toBeNull();
  type(part('day'), '09');
  expect(formData()).toEqual({ due: '2026-12-09' });
});

test('DateTimePicker waits for both the date and the time', () => {
  const onValueChange = vi.fn();
  mount(() => (
    <form>
      <DateTimePicker aria-label="Pickup" name="at" locale="en-GB" onValueChange={onValueChange} />
    </form>
  ));
  type(part('day'), '24');
  type(part('month'), '12');
  type(part('year'), '2026');
  expect(onValueChange).not.toHaveBeenCalled();
  expect(formData()).toEqual({ at: '' });
  type(part('hour'), '16');
  type(part('minute'), '30');
  expect(onValueChange).toHaveBeenCalledExactlyOnceWith({ ...date(24), hour: 16, minute: 30, second: 0 });
  expect(formData()).toEqual({ at: '2026-12-24T16:30:00' });
  part('minute').dispatchEvent(new KeyboardEvent('keydown', { key: 'Backspace', bubbles: true }));
  expect(onValueChange).toHaveBeenLastCalledWith(null);
  // The half that is still filled in stays.
  expect((part('day') as HTMLInputElement).value).toBe('24');
});

test('DateRangePicker: two days from the calendar, two names in the form', () => {
  const onValueChange = vi.fn();
  mount(() => (
    <form>
      <DateRangePicker
        aria-label="Stay"
        startName="from"
        endName="to"
        locale="en-GB"
        defaultValue={{ start: date(14), end: date(18) }}
        onValueChange={onValueChange}
      />
    </form>
  ));
  expect(all('[role=group] [role=group]').map((g) => g.getAttribute('aria-label'))).toEqual(['Start date', 'End date']);
  $('[aria-label="Choose from a calendar"]').click();
  $('[data-date="2026-12-20"]').click();
  expect($('[role=dialog]')).not.toBeNull();
  $('[data-date="2026-12-22"]').click();
  expect(onValueChange).toHaveBeenCalledExactlyOnceWith({ start: date(20), end: date(22) });
  expect(formData()).toEqual({ from: '2026-12-20', to: '2026-12-22' });
});

test('DateRangePicker: a typed end before the start is marked, and is no value', () => {
  const onValueChange = vi.fn();
  mount(() => (
    <DateRangePicker
      aria-label="Stay"
      locale="en-GB"
      defaultValue={{ start: date(14), end: date(18) }}
      onValueChange={onValueChange}
    />
  ));
  type(part('day', 1), '09');
  expect(onValueChange).toHaveBeenLastCalledWith(null);
  expect($('[role=group]').getAttribute('aria-invalid')).toBe('true');
  type(part('day', 1), '20');
  expect(onValueChange).toHaveBeenLastCalledWith({ start: date(14), end: date(20) });
  expect($('[role=group]').hasAttribute('aria-invalid')).toBe(false);
});

test('a date the parent sets takes the place of one that was half typed', () => {
  const [value, setValue] = signal<{ start: ReturnType<typeof date>; end: ReturnType<typeof date> } | null>(null);
  mount(() => <DateRangePicker aria-label="Stay" locale="en-GB" value={value()} />);
  type(part('day'), '01');
  setValue({ start: date(3), end: date(5) });
  expect((part('day') as HTMLInputElement).value).toBe('03');
  expect((part('day', 1) as HTMLInputElement).value).toBe('05');
});

const file = (name: string, mime: string, size = 1) => new File(['x'.repeat(size)], name, { type: mime });
const choose = (files: File[]) => {
  const input = $('input[type=file]') as HTMLInputElement;
  Object.defineProperty(input, 'files', { value: files, configurable: true, writable: true });
  input.dispatchEvent(new Event('change', { bubbles: true }));
};
test('FileUpload hands on what fits, and says why the rest does not', () => {
  const onFiles = vi.fn();
  mount(() => (
    <FileUpload.Root label="Drop photos here" accept="image/*,.pdf" maxSize={5} multiple onFiles={onFiles} />
  ));
  const [good, pdf, wrong, big] = [
    file('a.png', 'image/png'),
    file('b.PDF', ''),
    file('c.txt', 'text/plain'),
    file('d.png', 'image/png', 6),
  ];
  choose([good, pdf, wrong, big]);
  expect(onFiles).toHaveBeenCalledWith(
    [good, pdf],
    [
      { file: wrong, reason: 'type' },
      { file: big, reason: 'size' },
    ],
  );
});

test('FileUpload.Item shows how far it is, what went wrong, and can be removed', () => {
  const onRemove = vi.fn();
  mount(() => (
    <ul>
      <FileUpload.Item name="front.jpg" progress={68} onRemove={onRemove} />
      <FileUpload.Item name="back.jpg" error="Too large." />
    </ul>
  ));
  expect($('[role=progressbar]').getAttribute('aria-label')).toBe('front.jpg');
  expect(all('li')[1]?.textContent).toContain('Too large.');
  $('[aria-label="Remove front.jpg"]').click();
  expect(onRemove).toHaveBeenCalled();
});

test('ColorPicker: every control has a name, and the screen picker is there only where it works', async () => {
  const onValueChange = vi.fn();
  mount(() => <ColorPicker defaultValue="#336699" />);
  expect($('[aria-label="Pick from the screen"]')).toBeNull();
  expect(all('[role=slider]').map((el) => el.getAttribute('aria-label'))).toEqual(['Saturation and brightness', 'Hue']);
  dispose();
  vi.stubGlobal(
    'EyeDropper',
    class {
      open = async () => ({ sRGBHex: '#ff0000' });
    },
  );
  mount(() => <ColorPicker defaultValue="#336699" onValueChange={onValueChange} />);
  $('[aria-label="Pick from the screen"]').click();
  await expect.poll(() => onValueChange.mock.calls).toEqual([['#ff0000']]);
  dispose();
  mount(() => <ColorPicker defaultValue="#336699" disabled />);
  expect(all('[role=slider]').map((el) => el.getAttribute('aria-disabled'))).toEqual(['true', 'true']);
  expect(all('input, button').map((el) => el.matches(':disabled'))).toEqual([true, true]);
  vi.unstubAllGlobals();
});

const Items = (props: { run: () => void }) => (
  <>
    <Command.Input placeholder="Type a command" />
    <Command.List>
      <Command.Group heading="Go to">
        <Command.Item value="orders" onSelect={props.run}>
          Orders
        </Command.Item>
        <Command.Item value="people">Customers</Command.Item>
      </Command.Group>
    </Command.List>
    <Command.Empty>Nothing found.</Command.Empty>
  </>
);
test('Command narrows as you type, and says when nothing is left', () => {
  const run = vi.fn();
  mount(() => (
    <Command.Root label="Commands">
      <Items run={run} />
    </Command.Root>
  ));
  fill($('input'), 'ord');
  expect(all('[role=option]:not([hidden])').map((el) => el.textContent)).toEqual(['Orders']);
  $('input').dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
  expect(run).toHaveBeenCalled();
  fill($('input'), 'zzz');
  expect($('[role=status]').textContent).toBe('Nothing found.');
});

test('CommandDialog opens with its keys, and closes when a command runs', async () => {
  const run = vi.fn();
  mount(() => (
    <CommandDialog label="Commands" hotkey="k">
      <Items run={run} />
    </CommandDialog>
  ));
  expect($('[role=dialog]')).toBeNull();
  const press = new KeyboardEvent('keydown', { key: 'k', ctrlKey: true, bubbles: true, cancelable: true });
  document.dispatchEvent(press);
  expect(press.defaultPrevented).toBe(true);
  expect(document.getElementById($('[role=dialog]').getAttribute('aria-labelledby') as string)?.textContent).toBe(
    'Commands',
  );
  $('[role=option]').click();
  expect(run).toHaveBeenCalled();
  await expect.poll(() => $('[role=dialog]')).toBeNull();
});

test('VirtualList builds only the rows that show', () => {
  mount(() => (
    <VirtualList aria-label="Customers" count={10000} height={200} itemSize={40}>
      {(index) => `Customer ${index + 1}`}
    </VirtualList>
  ));
  expect(all('[role=listitem]').length).toBeLessThan(20);
  expect($('[role=listitem]').textContent).toBe('Customer 1');
});

test('Carousel: named buttons, a dot for each slide', () => {
  mount(() => (
    <Carousel.Root aria-label="Teas">
      <Carousel.Slide>Assam</Carousel.Slide>
      <Carousel.Slide>Uji</Carousel.Slide>
    </Carousel.Root>
  ));
  expect($('[aria-label=Previous]').getAttribute('aria-disabled')).toBe('true');
  $('[aria-label=Next]').click();
  expect($('[aria-label=Next]').getAttribute('aria-disabled')).toBe('true');
  expect(all('[data-part=dots] > span').map((el) => el.dataset.state)).toEqual(['inactive', 'active']);
});

test('every built-in word can be replaced', () => {
  mount(() => (
    <>
      <NumberInput aria-label="Packs" labels={{ decrease: 'কমান', increase: 'বাড়ান' }} />
      <TagsInput aria-label="Tags" defaultValue={['Assam']} labels={{ remove: (tag) => `${tag} মুছুন` }} />
      <ColorPicker defaultValue="#336699" labels={{ area: 'ছায়া', hue: 'রং', input: 'কোড' }} />
      <DateRangePicker aria-label="Stay" labels={{ open: 'ক্যালেন্ডার', start: 'শুরু', end: 'শেষ' }} />
      <FileUpload.Root button="ফাইল বাছুন" />
      <ul>
        <FileUpload.Item name="a.jpg" note="2 MB" onRemove={() => {}} labels={{ remove: (name) => `${name} মুছুন` }} />
      </ul>
    </>
  ));
  const names = all('[aria-label]').map((el) => el.getAttribute('aria-label'));
  for (const name of ['কমান', 'বাড়ান', 'Assam মুছুন', 'ছায়া', 'রং', 'কোড', 'ক্যালেন্ডার', 'শুরু', 'শেষ', 'a.jpg মুছুন'])
    expect(names).toContain(name);
  expect(document.body.textContent).toContain('ফাইল বাছুন');
  expect($('li').textContent).toContain('2 MB');
});

test('a typed date outside min and max, or on a day that is taken, is marked and is no value', () => {
  const onValueChange = vi.fn();
  mount(() => (
    <DatePicker
      aria-label="Due"
      locale="en-GB"
      defaultValue={date(14)}
      min={date(10)}
      max={date(20)}
      isDateUnavailable={(d) => d.day === 16}
      onValueChange={onValueChange}
    />
  ));
  for (const day of ['09', '21', '16']) {
    type(part('day'), day);
    expect(onValueChange, day).toHaveBeenLastCalledWith(null);
    expect($('[data-invalid]'), day).not.toBeNull();
  }
  type(part('day'), '12');
  expect(onValueChange).toHaveBeenLastCalledWith(date(12));
  expect($('[data-invalid]')).toBeNull();
});

test('ColorPicker: a screen pick that was called off changes nothing', async () => {
  const onValueChange = vi.fn();
  const open = vi.fn(() => Promise.reject(new DOMException('Called off', 'AbortError')));
  vi.stubGlobal(
    'EyeDropper',
    class {
      open = open;
    },
  );
  mount(() => <ColorPicker defaultValue="#336699" onValueChange={onValueChange} />);
  $('[aria-label="Pick from the screen"]').click();
  await expect.poll(() => open.mock.calls.length).toBe(1);
  await Promise.resolve();
  expect(onValueChange).not.toHaveBeenCalled();
  vi.unstubAllGlobals();
});

test('CommandDialog leaves other keys alone, and stays open when asked to', () => {
  const onOpenChange = vi.fn();
  mount(() => (
    <CommandDialog label="Commands" hotkey="k" onOpenChange={onOpenChange}>
      <Command.Input />
      <Command.List>
        <Command.Item value="stay" onClick={(event: MouseEvent) => event.preventDefault()}>
          Stay
        </Command.Item>
        <Command.Item value="off" disabled>
          Off
        </Command.Item>
      </Command.List>
    </CommandDialog>
  ));
  const press = (init: KeyboardEventInit) =>
    document.dispatchEvent(new KeyboardEvent('keydown', { bubbles: true, cancelable: true, ...init }));
  press({ key: 'k' });
  press({ key: 'j', ctrlKey: true });
  press({ key: 'k', ctrlKey: true, shiftKey: true });
  expect(onOpenChange).not.toHaveBeenCalled();
  press({ key: 'K', metaKey: true });
  expect(onOpenChange).toHaveBeenLastCalledWith(true);
  for (const option of all('[role=option]')) option.click();
  expect($('[role=dialog]')).not.toBeNull();
  press({ key: 'k', metaKey: true });
  expect(onOpenChange).toHaveBeenLastCalledWith(false);
});

test('FileUpload shows that a file is over it, and without rules takes everything', () => {
  const onFiles = vi.fn();
  mount(() => <FileUpload.Root label="Files" onFiles={onFiles} />);
  const input = $('input[type=file]');
  input.dispatchEvent(new Event('dragenter', { bubbles: true }));
  expect($('[data-over]')).not.toBeNull();
  input.dispatchEvent(new Event('dragleave', { bubbles: true }));
  expect($('[data-over]')).toBeNull();
  const any = file('notes', '');
  choose([any]);
  expect(onFiles).toHaveBeenCalledWith([any], []);
  onFiles.mockClear();
  choose([]);
  expect(onFiles).not.toHaveBeenCalled();
});

test('MultiSelect in a form: one entry for each choice, and none while it is off', () => {
  const options = [{ value: 'a', label: 'Assam' }];
  mount(() => (
    <form>
      <MultiSelect aria-label="On" name="on" options={options} defaultValue={['a', 'gone']} />
      <MultiSelect aria-label="Off" name="off" options={options} defaultValue={['a']} disabled />
      <MultiSelect aria-label="Must" name="must" options={options} required />
    </form>
  ));
  const data = new FormData($('form') as HTMLFormElement);
  expect(data.getAll('on')).toEqual(['a', 'gone']);
  expect(data.has('off')).toBe(false);
  // An option that is no longer offered shows its value.
  expect($('[aria-label="Remove gone"]')).not.toBeNull();
  expect($('[aria-label=Must]').getAttribute('aria-required')).toBe('true');
});

test('an id given to FormField is that of the control, and the label follows', () => {
  mount(() => <FormField id="phone" label="Phone" name="phone" />);
  const field = document.querySelector('input') as HTMLInputElement;
  expect([field.id, field.labels?.[0]?.textContent]).toEqual(['phone', 'Phone']);
});

test('required, through FormField, stops the form until there is a value', () => {
  mount(() => (
    <form>
      <FormField as={PinInput} label="Code" name="code" length={1} required />
      <FormField as={TagsInput} label="Kinds" name="kind" required />
      <FormField as={DateField} label="Born" name="born" locale="en-GB" required />
      <FormField as={TimeField} label="At" name="at" locale="en-GB" required />
      <FormField as={FileUpload.Root} label="Photos" required />
    </form>
  ));
  const form = $('form') as HTMLFormElement;
  const missing = () => [...form.querySelectorAll('input')].filter((el) => !el.checkValidity()).map((el) => el.name);
  expect(missing()).toEqual(['code', 'kind', 'born', 'at']);
  fill($('[aria-label="Digit 1"]'), '7');
  fill(
    all('input').find((el) => el.getAttribute('aria-required') && el.getAttribute('type') !== 'file') as HTMLElement,
    'Green,',
  );
  type(part('day'), '24');
  type(part('month'), '12');
  type(part('year'), '2026');
  type(part('hour'), '16');
  type(part('minute'), '30');
  expect(missing()).toEqual([]);
  expect(form.checkValidity()).toBe(true);
});
