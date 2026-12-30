import { CoffeeIcon, GiftIcon, LeafIcon, PlusIcon, ReceiptIcon, SettingsIcon, UsersIcon } from '@brishstack/icons/jsx';
import { type Renderable, signal } from '@brishstack/js';
import {
  Button,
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
  Kbd,
  NumberInput,
  PinInput,
  TagsInput,
  TimeField,
  VirtualList,
} from '../../src/libraries/brishstack/index.js';

const Part = (props: { name: string; children: Renderable }) => (
  <section class="grid min-w-0 grid-cols-1 content-start justify-items-start gap-3">
    <h2 class="text-sm font-semibold text-quiet">{props.name}</h2>
    {props.children}
  </section>
);
const date = (day: number) => ({ year: 2026, month: 12, day });

const Commands = (props: { children?: Renderable }) => (
  <>
    <Command.Input placeholder="Type a command">{props.children}</Command.Input>
    <Command.List>
      <Command.Group heading="Go to">
        <Command.Item value="orders">
          <ReceiptIcon /> Orders
        </Command.Item>
        <Command.Item value="customers">
          <UsersIcon /> Customers
        </Command.Item>
        <Command.Item value="settings">
          <SettingsIcon /> Settings
        </Command.Item>
      </Command.Group>
      <Command.Group heading="Do">
        <Command.Item value="new-order" keywords={['add', 'create']}>
          <PlusIcon /> New order
        </Command.Item>
      </Command.Group>
    </Command.List>
    <Command.Empty>Nothing found. Try another word.</Command.Empty>
  </>
);

/** Numbers, codes, files, dates, colours, commands and long lists, on one page. The browser tests check this page. */
export const Advanced = (props: { locale?: string }) => {
  const locale = props.locale ?? 'en-GB';
  const [open, setOpen] = signal(false);
  return (
    <div class="grid grid-cols-1 gap-x-8 gap-y-9 p-4 md:grid-cols-2 lg:grid-cols-3">
      <Part name="NumberInput">
        <NumberInput aria-label="Packs" defaultValue={12} min={0} />
      </Part>
      <Part name="PinInput">
        <PinInput aria-label="Code from the message" defaultValue="407" />
      </Part>
      <Part name="TagsInput">
        <TagsInput aria-label="Kinds" defaultValue={['Assam', 'Green', 'Spiced']} placeholder="Add a tag" />
      </Part>
      <Part name="DatePicker">
        <FormField as={DatePicker} label="Delivery day" locale={locale} defaultValue={date(17)} class="w-full" />
      </Part>
      <Part name="DateRangePicker">
        <FormField
          as={DateRangePicker}
          label="Stay"
          locale={locale}
          defaultValue={{ start: date(14), end: date(18) }}
          class="w-full"
        />
      </Part>
      <Part name="DateTimePicker">
        <FormField
          as={DateTimePicker}
          label="Pickup"
          locale={locale}
          hourCycle={12}
          defaultValue={{ ...date(24), hour: 16, minute: 30, second: 0 }}
          class="w-full"
        />
      </Part>
      <Part name="DateField">
        <FormField as={DateField} label="Born" description="Still empty." locale={locale} class="w-full" />
      </Part>
      <Part name="TimeField">
        <FormField
          as={TimeField}
          label="Opens at"
          locale={locale}
          defaultValue={{ hour: 9, minute: 0, second: 0 }}
          class="w-full"
        />
      </Part>
      <Part name="FileUpload">
        <FileUpload.Root label="Drop photos here" hint="Up to 10 MB each" accept="image/*" multiple />
        <ul class="grid w-full grid-cols-1 gap-1">
          <FileUpload.Item name="teapot-front.jpg" progress={68} onRemove={() => {}} />
          <FileUpload.Item name="teapot.psd" error="Only pictures." onRemove={() => {}} />
        </ul>
      </Part>
      <Part name="Calendar">
        <Calendar locale={locale} defaultValue={date(17)} isDateUnavailable={(d) => d.day === 25} />
      </Part>
      <Part name="ColorPicker">
        <ColorPicker defaultValue="#0e7c86" />
      </Part>
      <Part name="Command and CommandDialog">
        <Command.Root label="Commands">
          <Commands />
        </Command.Root>
        <Button onClick={() => setOpen(true)}>
          Open over the page <Kbd>Ctrl K</Kbd>
        </Button>
        <CommandDialog label="All commands" hotkey="k" open={open()} onOpenChange={setOpen}>
          <Commands>
            <Kbd>Esc</Kbd>
          </Commands>
        </CommandDialog>
      </Part>
      <Part name="Carousel">
        <Carousel.Root aria-label="Teas" defaultIndex={1}>
          <Carousel.Slide>
            <CoffeeIcon class="size-8" />
          </Carousel.Slide>
          <Carousel.Slide>
            <LeafIcon class="size-8" />
          </Carousel.Slide>
          <Carousel.Slide>
            <GiftIcon class="size-8" />
          </Carousel.Slide>
        </Carousel.Root>
      </Part>
      <Part name="VirtualList">
        <VirtualList aria-label="Customers" count={10000} height={190}>
          {(index) => (
            <>
              <span class="w-12 text-quiet tabular-nums">{(index + 1).toLocaleString('en')}</span> Customer {index + 1}
            </>
          )}
        </VirtualList>
      </Part>
    </div>
  );
};
