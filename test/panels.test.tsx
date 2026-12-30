import { signal } from '@brishstack/js';
import { render } from '@brishstack/web';
import { afterEach, expect, test, vi } from 'vitest';
import {
  AlertDialog,
  Button,
  Combobox,
  ConfirmDialog,
  ContextMenu,
  createToaster,
  Drawer,
  DropdownMenu,
  Field,
  FormField,
  HoverCard,
  Listbox,
  Menubar,
  MultiSelect,
  Popover,
  Sheet,
  SplitButton,
  ThemeScope,
  Toast,
  Toaster,
  Tooltip,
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
const tick = () => new Promise((r) => setTimeout(r));
const type = (input: HTMLElement, text: string) => {
  (input as HTMLInputElement).value = text;
  input.dispatchEvent(new Event('input', { bubbles: true }));
};
const press = (el: HTMLElement, key: string) =>
  el.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }));

test('AlertDialog: no cross, and focus starts on the safe way out', async () => {
  mount(() => (
    <AlertDialog.Root defaultOpen>
      <AlertDialog.Content>
        <AlertDialog.Title>Leave without saving?</AlertDialog.Title>
        <AlertDialog.Footer>
          <AlertDialog.Action as={Button} variant="primary">
            Leave
          </AlertDialog.Action>
          <AlertDialog.Cancel as={Button}>Stay</AlertDialog.Cancel>
        </AlertDialog.Footer>
      </AlertDialog.Content>
    </AlertDialog.Root>
  ));
  await tick();
  expect($('[role=alertdialog] [data-part=close]')).toBeNull();
  expect(document.activeElement?.textContent).toBe('Stay');
  expect($('[role=alertdialog]').className).toContain('max-w-sm');
});

const Remove = (props: Record<string, unknown>) => (
  <ConfirmDialog title="Delete 3 orders?" description="For good." action="Delete" onConfirm={() => {}} {...props}>
    <ConfirmDialog.Trigger as={Button}>Remove</ConfirmDialog.Trigger>
  </ConfirmDialog>
);
const submit = () => $('[role=alertdialog] button[type=submit]') as HTMLButtonElement;

test('ConfirmDialog confirms once, shows that it is working, and closes when the work is done', async () => {
  let finish = () => {};
  const onConfirm = vi.fn(() => new Promise<void>((resolve) => (finish = resolve)));
  mount(() => <Remove onConfirm={onConfirm} />);
  $('button').click();
  submit().click();
  submit().click();
  expect(onConfirm).toHaveBeenCalledOnce();
  expect(submit().getAttribute('aria-busy')).toBe('true');
  finish();
  await tick();
  expect($('[role=alertdialog]')).toBeNull();
});

test('ConfirmDialog stays open, ready to try again, when the work fails', async () => {
  const [error, setError] = signal('');
  mount(() => (
    <Remove
      description={error()}
      onConfirm={async () => {
        await tick();
        setError('Could not delete.');
        return false;
      }}
    />
  ));
  $('button').click();
  submit().click();
  await tick();
  await tick();
  expect($('[role=alertdialog]').textContent).toContain('Could not delete.');
  expect(submit().getAttribute('aria-busy')).toBeNull();
});

test('ConfirmDialog: work that ends after a cancel does not close the next one', async () => {
  let finish = () => {};
  mount(() => <Remove onConfirm={() => new Promise<void>((resolve) => (finish = resolve))} />);
  $('button').click();
  submit().click();
  ($('[role=alertdialog] button[type=button]') as HTMLElement).click();
  expect($('[role=alertdialog]')).toBeNull();
  $('button').click();
  expect(submit().getAttribute('aria-busy')).toBeNull();
  finish();
  await tick();
  expect($('[role=alertdialog]')).not.toBeNull();
});

test('ConfirmDialog with a phrase waits for it, and forgets it when closed', async () => {
  const onConfirm = vi.fn();
  mount(() => <Remove phrase="delete" onConfirm={onConfirm} labels={{ cancel: 'Keep' }} />);
  $('button').click();
  await tick();
  const input = $('[role=alertdialog] input');
  expect(document.activeElement).toBe(input);
  expect($('[role=alertdialog] label').textContent).toBe('Type delete to confirm.');
  expect(submit().disabled).toBe(true);
  type(input, 'delete');
  expect(submit().disabled).toBe(false);
  ($('[role=alertdialog] button[type=button]') as HTMLElement).click();
  $('button').click();
  expect(submit().disabled).toBe(true);
  expect($('[role=alertdialog] button[type=button]').textContent).toBe('Keep');
});

test('Sheet takes a side, and has the cross of a Dialog', () => {
  mount(() => (
    <Sheet.Root defaultOpen>
      <Sheet.Content side="start">
        <Sheet.Title>Filters</Sheet.Title>
      </Sheet.Content>
    </Sheet.Root>
  ));
  expect($('[role=dialog]').className).toContain('start-0');
  expect($('[role=dialog] [data-part=close]')).not.toBeNull();
});

test('Drawer has a named handle that closes it', () => {
  mount(() => (
    <Drawer.Root defaultOpen>
      <Drawer.Content>
        <Drawer.Title>Basket</Drawer.Title>
      </Drawer.Content>
    </Drawer.Root>
  ));
  const handle = $('[role=dialog] button');
  expect(handle.getAttribute('aria-label')).toBe('Close');
  handle.click();
  expect($('[role=dialog]')).toBeNull();
});

test('every panel keeps the theme it was opened from', async () => {
  mount(() => (
    <ThemeScope class="brand">
      <Tooltip.Root defaultOpen>
        <Tooltip.Trigger as={Button}>b</Tooltip.Trigger>
        <Tooltip.Content data-panel="">b</Tooltip.Content>
      </Tooltip.Root>
      <HoverCard.Root defaultOpen>
        <HoverCard.Trigger href="#c">c</HoverCard.Trigger>
        <HoverCard.Content data-panel="">c</HoverCard.Content>
      </HoverCard.Root>
      <DropdownMenu.Root defaultOpen>
        <DropdownMenu.Trigger as={Button}>d</DropdownMenu.Trigger>
        <DropdownMenu.Content data-panel="">
          <DropdownMenu.Item>d</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Root>
      <Combobox.Root>
        <Combobox.Input aria-label="e" />
        <Combobox.Content data-panel="">
          <Combobox.Item value="e">e</Combobox.Item>
        </Combobox.Content>
      </Combobox.Root>
    </ThemeScope>
  ));
  await tick();
  expect(all('[data-panel]').length).toBe(4);
  for (const panel of all('[data-panel]')) expect(panel.className).toContain('brand');
});

// By itself: a window takes the focus, and so closes an open menu.
test('a Sheet keeps the theme it was opened from', async () => {
  mount(() => (
    <ThemeScope class="brand">
      <Sheet.Root defaultOpen>
        <Sheet.Content data-panel="">
          <Sheet.Title>f</Sheet.Title>
        </Sheet.Content>
      </Sheet.Root>
    </ThemeScope>
  ));
  await tick();
  expect($('[data-panel]').className).toContain('brand');
});

test('a Popover keeps the theme too, and is named by its button', async () => {
  mount(() => (
    <ThemeScope class="brand">
      <Popover.Root defaultOpen>
        <Popover.Trigger as={Button}>a</Popover.Trigger>
        <Popover.Content data-panel="">a</Popover.Content>
      </Popover.Root>
    </ThemeScope>
  ));
  await tick();
  expect($('[data-panel]').className).toContain('brand');
  expect($('[data-panel]').getAttribute('aria-labelledby')).toBe($('button').id);
});

test('menus: a danger item, a shortcut, and a check on what is chosen', () => {
  const [wrap, setWrap] = signal(true);
  mount(() => (
    <DropdownMenu.Root defaultOpen>
      <DropdownMenu.Trigger as={Button}>Order</DropdownMenu.Trigger>
      <DropdownMenu.Content>
        <DropdownMenu.Label>Order</DropdownMenu.Label>
        <DropdownMenu.Item>
          Edit <DropdownMenu.Shortcut>E</DropdownMenu.Shortcut>
        </DropdownMenu.Item>
        <DropdownMenu.CheckboxItem checked={wrap()} onCheckedChange={setWrap}>
          Gift wrap
        </DropdownMenu.CheckboxItem>
        <DropdownMenu.RadioGroup value="a">
          <DropdownMenu.RadioItem value="a">A</DropdownMenu.RadioItem>
        </DropdownMenu.RadioGroup>
        <DropdownMenu.Separator />
        <DropdownMenu.Sub>
          <DropdownMenu.SubTrigger>Move to</DropdownMenu.SubTrigger>
          <DropdownMenu.SubContent>
            <DropdownMenu.Item>Archive</DropdownMenu.Item>
          </DropdownMenu.SubContent>
        </DropdownMenu.Sub>
        <DropdownMenu.Item variant="danger">Delete</DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  ));
  expect(all('[role=menuitem]').at(-1)?.className).toContain('text-danger-text');
  expect($('[role=menuitem] kbd').textContent).toBe('E');
  expect($('[role=menuitemradio]').getAttribute('aria-checked')).toBe('true');
  expect($('[role=menuitem][aria-haspopup] svg')).not.toBeNull();
  $('[role=menuitemcheckbox]').click();
  expect(wrap()).toBe(false);
});

test('ContextMenu and Menubar have the same parts as DropdownMenu, and their own way to open', async () => {
  mount(() => (
    <>
      <ContextMenu.Root>
        <ContextMenu.Trigger id="area">Photo</ContextMenu.Trigger>
        <ContextMenu.Content aria-label="Photo">
          <ContextMenu.Item>Open</ContextMenu.Item>
        </ContextMenu.Content>
      </ContextMenu.Root>
      <Menubar.Root aria-label="Editor">
        <Menubar.Menu value="file">
          <Menubar.Trigger>File</Menubar.Trigger>
          <Menubar.Content>
            <Menubar.Item>New</Menubar.Item>
          </Menubar.Content>
        </Menubar.Menu>
      </Menubar.Root>
    </>
  ));
  $('#area').dispatchEvent(new MouseEvent('contextmenu', { bubbles: true, clientX: 5, clientY: 5 }));
  expect($('[role=menu]').textContent).toBe('Open');
  press($('[role=menu] [role=menuitem]'), 'Escape');
  $('[role=menubar] button').click();
  expect(all('[role=menu]').at(-1)?.textContent).toBe('New');
  const shared = (o: object) => Object.keys(o).filter((k) => !['Root', 'Trigger', 'Menu'].includes(k));
  expect(shared(ContextMenu)).toEqual(shared(DropdownMenu));
  expect(shared(Menubar)).toEqual(shared(DropdownMenu));
});

test('SplitButton: both halves share a look; the main one acts and the other opens the menu', () => {
  const publish = vi.fn();
  mount(() => (
    <SplitButton.Root variant="primary" size="sm">
      <SplitButton.Action onClick={publish}>Publish</SplitButton.Action>
      <SplitButton.Trigger label="More ways to publish" />
      <SplitButton.Content>
        <SplitButton.Item>Save as draft</SplitButton.Item>
      </SplitButton.Content>
    </SplitButton.Root>
  ));
  const [action, trigger] = all('[role=group] button') as [HTMLElement, HTMLElement];
  for (const half of [action, trigger]) expect(half.className).toMatch(/btn-primary.*|control-sm/);
  expect(trigger.className).toContain('btn-primary');
  action.click();
  expect(publish).toHaveBeenCalledOnce();
  expect($('[role=menu]')).toBeNull();
  trigger.click();
  expect($('[role=menu]').textContent).toBe('Save as draft');
  expect(trigger.getAttribute('aria-label')).toBe('More ways to publish');
});

test('Toaster shows the look, the words and the action; the action also closes it', () => {
  const toaster = createToaster();
  const undo = vi.fn();
  mount(() => <Toaster toaster={toaster} />);
  expect($('[role=region]').getAttribute('aria-label')).toBe('Notifications');
  toaster.add({
    title: 'Order sent',
    description: 'It arrives on Tuesday.',
    variant: 'success',
    action: { label: 'Undo', onClick: undo },
  });
  toaster.add({ title: 'Payment failed', variant: 'danger' });
  const [sent, failed] = all('li') as [HTMLElement, HTMLElement];
  expect(sent.getAttribute('role')).toBeNull();
  // The item stays one of the list; the alert is inside it.
  expect(failed.getAttribute('role')).toBeNull();
  expect(failed.querySelector('[role=alert]')?.textContent).toContain('Payment failed');
  expect(sent.textContent).toContain('It arrives on Tuesday.');
  all('li button')
    .find((b) => b.textContent === 'Undo')
    ?.click();
  expect(undo).toHaveBeenCalledOnce();
  expect(all('li').length).toBe(1);
  $('li button[aria-label=Dismiss]').click();
  expect($('li')).toBeNull();
});

test('Listbox: one gets a check, several get boxes', () => {
  const Sizes = (props: { type?: 'multiple' }) => (
    <Listbox.Root aria-label="Size" type={props.type} defaultValue={props.type ? ['s'] : 's'}>
      <Listbox.Item value="s">Small</Listbox.Item>
      <Listbox.Item value="m">Medium</Listbox.Item>
    </Listbox.Root>
  );
  mount(() => (
    <>
      <Sizes />
      <Sizes type="multiple" />
    </>
  ));
  expect(all('[role=listbox]').map((l) => l.querySelectorAll('[data-part=box]').length)).toEqual([0, 2]);
});

const Teas = (props: Record<string, unknown> & { empty?: string }) => (
  <Combobox.Root {...props}>
    <Combobox.Input aria-label="Tea" />
    <Combobox.Content empty={props.empty}>
      <Combobox.Item value="dj">Darjeeling</Combobox.Item>
      <Combobox.Item value="cs">Cedar smoked</Combobox.Item>
      <Combobox.Item value="mt" textValue="Mint পুদিনা">
        <b>Mint</b>
      </Combobox.Item>
    </Combobox.Content>
  </Combobox.Root>
);
const input = () => $('[role=combobox]') as HTMLInputElement;
const options = () => all('[role=option]').map((o) => o.textContent);

test('Combobox filters its own items and marks what matched', () => {
  mount(() => <Teas />);
  type(input(), 'DAR');
  expect(options()).toEqual(['Darjeeling', 'Cedar smoked']);
  expect(all('mark').map((m) => m.textContent)).toEqual(['Dar', 'dar']);
  type(input(), 'পুদি');
  expect(options()).toEqual(['Mint']);
});

test('Combobox: an item with more than text fills the field with its textValue, chosen or set', () => {
  mount(() => <Teas />);
  type(input(), 'min');
  $('[role=option]').click();
  expect(input().value).toBe('Mint পুদিনা');
  document.body.textContent = '';
  mount(() => <Teas defaultValue="mt" />);
  expect(input().value).toBe('Mint পুদিনা');
});

test('Combobox: when the owner keeps the value, the field says it again after typing or emptying', async () => {
  mount(() => <Teas value="cs" />);
  expect(input().value).toBe('Cedar smoked');
  type(input(), 'zz');
  press(input(), 'Tab');
  expect(input().value).toBe('Cedar smoked');
  press(input(), 'Escape');
  await Promise.resolve();
  expect(input().value).toBe('Cedar smoked');
  type(input(), '');
  await Promise.resolve();
  expect(input().value).toBe('');
});

test('Combobox: choosing fills the field, and opening again shows everything', () => {
  const onValueChange = vi.fn();
  mount(() => <Teas onValueChange={onValueChange} />);
  type(input(), 'ced');
  $('[role=option]').click();
  expect(onValueChange).toHaveBeenLastCalledWith('cs');
  expect(input().value).toBe('Cedar smoked');
  input().click();
  expect(options().length).toBe(3);
  expect($('[aria-selected=true]').textContent).toBe('Cedar smoked');
});

test('Combobox says that nothing was found, on screen and aloud', () => {
  mount(() => <Teas empty="No such tea" />);
  expect($('[aria-live]').textContent).toBe('');
  type(input(), 'zzz');
  expect(options()).toEqual([]);
  expect($('[role=listbox]').textContent).toBe('No such tea');
  expect($('[aria-live]').textContent).toBe('No such tea');
});

test('Combobox shows the text of the value it starts with, and follows a value set from outside', async () => {
  const [value, setValue] = signal('dj');
  const onInputValueChange = vi.fn();
  mount(() => <Teas value={value()} onValueChange={setValue} onInputValueChange={onInputValueChange} />);
  await tick();
  expect(input().value).toBe('Darjeeling');
  setValue('cs');
  expect(input().value).toBe('Cedar smoked');
  setValue('');
  expect(input().value).toBe('');
  // Nobody typed.
  expect(onInputValueChange).not.toHaveBeenCalled();
  // Editing the text drops the choice, and keeps what was typed.
  setValue('dj');
  type(input(), 'Darj');
  expect(value()).toBe('');
  expect(input().value).toBe('Darj');
});

test('Combobox leaves the items alone with filter={false}, or uses your own filter', () => {
  mount(() => <Teas filter={false} />);
  type(input(), 'zzz');
  expect(options().length).toBe(3);
  dispose();
  document.body.textContent = '';
  mount(() => <Teas filter={(text: string, query: string) => text.startsWith(query)} />);
  type(input(), 'C');
  expect(options()).toEqual(['Cedar smoked']);
});

const milk = [
  { value: 'milk', label: 'Milk' },
  { value: 'honey', label: 'Honey' },
  { value: 'ginger', label: 'Ginger', disabled: true },
];

test('MultiSelect: tags for what is chosen, boxes to choose with, and one input each for a form', async () => {
  const onValueChange = vi.fn();
  mount(() => (
    <form>
      <MultiSelect
        aria-label="Add"
        options={milk}
        defaultValue={['milk']}
        onValueChange={onValueChange}
        placeholder="Anything to add?"
        name="add"
      />
    </form>
  ));
  const data = () => new FormData($('form') as HTMLFormElement).getAll('add');
  expect(data()).toEqual(['milk']);
  expect($('[role=combobox]').textContent).toBe('Milk');
  $('[role=combobox]').click();
  await tick();
  all('[role=option]')[1]?.click();
  expect(onValueChange).toHaveBeenLastCalledWith(['milk', 'honey']);
  expect($('[role=listbox]')).not.toBeNull();
  expect(data()).toEqual(['milk', 'honey']);
  $('[aria-label="Remove Milk"]').click();
  expect(data()).toEqual(['honey']);
  expect(document.activeElement).toBe($('[role=combobox]'));
  $('[aria-label="Remove Honey"]').click();
  expect($('[role=combobox]').textContent).toBe('Anything to add?');
});

test('MultiSelect opens with the down arrow, and takes a field’s label, error and disabled', async () => {
  mount(() => (
    <>
      <FormField as={MultiSelect} label="Add" error="Choose one." options={milk} />
      <Field.Root disabled>
        <Field.Control as={MultiSelect} options={milk} value={['milk']} />
      </Field.Root>
    </>
  ));
  const [first, second] = all('[role=combobox]') as [HTMLButtonElement, HTMLButtonElement];
  expect($('label').getAttribute('for')).toBe(first.id);
  expect(first.getAttribute('aria-invalid')).toBe('true');
  expect(second.disabled).toBe(true);
  expect(($('[aria-label="Remove Milk"]') as HTMLButtonElement).disabled).toBe(true);
  press(first, 'ArrowDown');
  await tick();
  expect($('[role=dialog]').getAttribute('aria-label')).toBe('Add');
  expect($('[role=listbox]').getAttribute('aria-label')).toBe('Add');
});

test('ConfirmDialog: when onConfirm throws, it stays open, can be tried again, and the error is not swallowed', async () => {
  const seen = vi.fn();
  const listener = (error: unknown) => seen((error as Error).message);
  const others = process.listeners('unhandledRejection');
  process.removeAllListeners('unhandledRejection');
  process.on('unhandledRejection', listener);
  try {
    mount(() => <Remove onConfirm={() => Promise.reject(new Error('offline'))} />);
    $('button').click();
    submit().click();
    await tick();
    await tick();
    expect($('[role=alertdialog]')).not.toBeNull();
    expect(submit().getAttribute('aria-busy')).toBeNull();
    expect(seen).toHaveBeenCalledWith('offline');
  } finally {
    process.off('unhandledRejection', listener);
    for (const other of others) process.on('unhandledRejection', other);
  }
});

test('ConfirmDialog without a trigger, opened by its owner, in other words', () => {
  const [open, setOpen] = signal(true);
  mount(() => (
    <ConfirmDialog
      title="Archive?"
      description="You can bring it back."
      action="Archive"
      variant="primary"
      phrase="ok"
      open={open()}
      onOpenChange={setOpen}
      onConfirm={() => {}}
      labels={{ phrase: (word) => `লিখুন ${word}` }}
    />
  ));
  expect($('label').textContent).toBe('লিখুন ok');
  expect(submit().className).toContain('btn-primary');
  // Enter in the field, before the word is right.
  $('form').dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
  expect(open()).toBe(true);
  ($('[role=alertdialog] button[type=button]') as HTMLElement).click();
  expect(open()).toBe(false);
});

test('Toaster: a place, other words, and toasts shown your own way', () => {
  const toaster = createToaster();
  mount(() => (
    <>
      <Toaster toaster={toaster} placement="top" label="খবর" labels={{ close: 'বন্ধ' }} />
      <Toaster toaster={toaster}>{(toast) => <Toast toast={toast} class="bg-soft" data-mine="" />}</Toaster>
    </>
  ));
  expect($('[role=region]').className).toContain('top-4');
  expect($('[role=region]').getAttribute('aria-label')).toBe('খবর');
  for (const variant of ['info', 'warning'] as const) toaster.add({ description: variant, variant, urgent: true });
  toaster.add({ title: 'plain' });
  expect(all('li button[aria-label=বন্ধ]').length).toBe(3);
  expect(all('li > [role=alert]').length).toBe(4);
  expect(all('[data-mine]').map((li) => li.querySelectorAll(':scope > div > svg').length)).toEqual([1, 1, 0]);
  expect($('[data-mine]').className).toContain('bg-soft');
  expect($('[data-mine]').className).not.toMatch(/\bbg-surface\b/);
});

test('MultiSelect: required holds a form back until something is chosen; its owner has the last word', async () => {
  const [value, setValue] = signal<string[]>([]);
  mount(() => (
    <form>
      <MultiSelect
        options={milk}
        value={value()}
        onValueChange={setValue}
        name="add"
        required
        placeholder="Add"
        labels={{ remove: (label) => `${label} বাদ` }}
      />
    </form>
  ));
  const form = $('form') as HTMLFormElement;
  expect(form.checkValidity()).toBe(false);
  expect($('[role=combobox]').getAttribute('aria-required')).toBe('true');
  // A value that is not among the options still shows, so that nothing is lost unseen.
  setValue(['milk', 'old']);
  expect(form.checkValidity()).toBe(true);
  expect($('[role=combobox]').textContent).toBe('Milk, old');
  expect($('[aria-label="Milk বাদ"]')).not.toBeNull();
});

test('a Combobox part outside its Root says so', () => {
  dispose = () => {};
  expect(() => mount(() => <Combobox.Input aria-label="x" />)).toThrow('inside <Combobox.Root>');
});
