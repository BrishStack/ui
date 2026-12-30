// The made-up shop of the preview, built from `ui` as an app would be.
import { CalendarIcon, PlusIcon, PuzzleIcon, UsersIcon, WrenchIcon } from '@brishstack/icons/jsx';
import { For, onCleanup, type Renderable, signal } from '@brishstack/js';
import {
  Badge,
  Button,
  Calendar,
  Card,
  createToaster,
  Dialog,
  Field,
  FormField,
  Heading,
  Listbox,
  RadioGroup,
  SegmentedControl,
  Select,
  Sidebar,
  Switch,
  Table,
  Textarea,
  Toaster,
} from '../src/libraries/brishstack/index.js';
import { type Lang, languages, words } from './shop-words.js';

/** Press it to see the loading icon, for 4 seconds. */
function Save(props: { children: Renderable }): Renderable {
  const [saving, setSaving] = signal(false);
  let timer: ReturnType<typeof setTimeout> | undefined;
  onCleanup(() => clearTimeout(timer));
  const save = () => {
    setSaving(true);
    timer = setTimeout(() => setSaving(false), 4000);
  };
  return (
    <Button variant="primary" loading={saving()} onClick={save}>
      {props.children}
    </Button>
  );
}

/** A real dialog, with a list in it. */
function NewRepair(props: { t: (typeof words)[Lang] }): Renderable {
  const { t } = props;
  return (
    <Dialog.Root>
      <Dialog.Trigger as={Button} variant="primary">
        <PlusIcon /> {t.add}
      </Dialog.Trigger>
      <Dialog.Content>
        <Dialog.Title>{t.add}</Dialog.Title>
        <Dialog.Body>
          <FormField label={t.customer} value="Mei Lin" />
          <FormField label={t.bicycle} value={t.bikes[0]} />
          <Select.Root defaultValue={t.people[0]}>
            <Field.Root>
              <Field.Label>{t.who}</Field.Label>
              <Field.Control as={Select.Trigger} />
            </Field.Root>
            <Select.Content>
              <For each={t.people}>{(name) => <Select.Item value={name}>{name}</Select.Item>}</For>
            </Select.Content>
          </Select.Root>
        </Dialog.Body>
        <Dialog.Footer>
          <Dialog.Close as={Button}>{t.cancel}</Dialog.Close>
          <Dialog.Close as={Button} variant="primary">
            {t.save}
          </Dialog.Close>
        </Dialog.Footer>
      </Dialog.Content>
    </Dialog.Root>
  );
}

/** One screen of the made-up shop. */
const Screen = (props: { label: string; class?: string; children: Renderable }) => (
  <section aria-label={props.label} class={`min-w-0 rounded-panel border border-line bg-surface ${props.class ?? ''}`}>
    {props.children}
  </section>
);

export function Screens(props: { lang: Lang }): Renderable {
  const t = words[props.lang];
  const toaster = createToaster();
  const { locale } = languages[props.lang];
  const money = new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: 'BDT',
    currencyDisplay: 'narrowSymbol',
    maximumFractionDigits: 0,
  });
  const status = ['success', 'info', 'warning', 'danger', 'success'] as const;
  const price = [650, 1850, 900, 2400, 1200];
  const people = ['Nadia Rahman', 'Tomás Vega', 'Mei Lin', 'Arif Hossain', 'Lena Vogt'];
  return (
    // With large text on a phone, a long word is wider than the screen, as in German: there it may break.
    <div class="grid grid-cols-1 items-start gap-5 @max-[14rem]:wrap-anywhere @3xl:grid-cols-[minmax(0,1fr)_18.5rem] @6xl:grid-cols-[minmax(0,1fr)_20rem_17.5rem]">
      <div class="grid min-w-0 grid-cols-1 gap-5 @3xl:col-span-2 @6xl:col-span-1">
        <Screen label={t.repairs} class="flex">
          <Sidebar.Root
            aria-label={t.shop}
            class="hidden w-52 shrink-0 rounded-none border-0 border-e bg-transparent @3xl:flex"
          >
            <Sidebar.Header class="font-heading">{t.shop}</Sidebar.Header>
            <Sidebar.Group>
              <Sidebar.Item href="#" active>
                <WrenchIcon class="size-4.5 shrink-0" /> {t.repairs}
              </Sidebar.Item>
              <Sidebar.Item href="#">
                <UsersIcon class="size-4.5 shrink-0" /> {t.customers}
              </Sidebar.Item>
              <Sidebar.Item href="#">
                <PuzzleIcon class="size-4.5 shrink-0" /> {t.parts}
              </Sidebar.Item>
              <Sidebar.Item href="#">
                <CalendarIcon class="size-4.5 shrink-0" /> {t.calendar}
              </Sidebar.Item>
            </Sidebar.Group>
          </Sidebar.Root>
          <div class="grid min-w-0 flex-1 grid-cols-1 content-start gap-3.5 py-4">
            <div class="flex flex-wrap items-center gap-3 px-4">
              <Heading level={2} class="me-auto">
                {t.repairs}
              </Heading>
              <SegmentedControl.Root aria-label={t.show} defaultValue="all">
                <SegmentedControl.Item value="all">{t.all}</SegmentedControl.Item>
                <SegmentedControl.Item value="open">{t.open}</SegmentedControl.Item>
                <SegmentedControl.Item value="ready">{t.ready}</SegmentedControl.Item>
              </SegmentedControl.Root>
              <NewRepair t={t} />
            </div>
            <Table.Root aria-label={t.repairs} class="rounded-none border-0 border-t">
              <Table.Header>
                <Table.Row>
                  <Table.Head>{t.bicycle}</Table.Head>
                  <Table.Head class="hidden @2xl:table-cell">{t.customer}</Table.Head>
                  <Table.Head>{t.status}</Table.Head>
                  <Table.Head class="text-end">{t.price}</Table.Head>
                </Table.Row>
              </Table.Header>
              <Table.Body>
                <For each={t.bikes}>
                  {(bike, index) => (
                    <Table.Row>
                      <Table.Cell class="font-semibold">{bike}</Table.Cell>
                      <Table.Cell class="hidden text-quiet @2xl:table-cell">{people[index()]}</Table.Cell>
                      <Table.Cell>
                        <Badge variant={status[index()]}>{t.states[index()]}</Badge>
                      </Table.Cell>
                      <Table.Cell class="text-end">{money.format(price[index()] as number)}</Table.Cell>
                    </Table.Row>
                  )}
                </For>
              </Table.Body>
            </Table.Root>
          </div>
        </Screen>

        <div class="grid place-items-center rounded-panel bg-black/50 px-4 py-5">
          <section
            aria-label={t.cancelTitle}
            class="grid w-full max-w-md gap-3 rounded-panel border border-line bg-surface p-5 shadow-xl"
          >
            <Heading level={3}>{t.cancelTitle}</Heading>
            <p class="text-sm text-quiet">{t.cancelText}</p>
            <div class="mt-1 flex flex-wrap justify-end gap-2.5">
              <Button>{t.keep}</Button>
              <Button variant="danger">{t.cancelRepair}</Button>
            </div>
          </section>
        </div>
      </div>

      <Screen label={t.add} class="grid grid-cols-1 gap-4 p-5">
        <Heading level={3}>{t.add}</Heading>
        <FormField label={t.customer} value="Mei Lin" />
        <FormField label={t.phone} value="01700 00" inputmode="tel" dir="ltr" error={t.phoneError} />
        <FormField as={Textarea} label={t.job} rows={2} class="[&_textarea]:min-h-16" value={t.jobText} />
        <RadioGroup.Root aria-label={t.handover} defaultValue="shop">
          <RadioGroup.Item value="shop" description={t.shopWhen}>
            {t.collect}
          </RadioGroup.Item>
          <RadioGroup.Item value="home" description={t.homeWhen(money.format(80))}>
            {t.home}
          </RadioGroup.Item>
        </RadioGroup.Root>
        <Switch defaultChecked>{t.message}</Switch>
        <div class="flex flex-wrap justify-end gap-2.5">
          <Button variant="ghost">{t.cancel}</Button>
          <Save>{t.save}</Save>
        </div>
      </Screen>

      <div class="grid min-w-0 grid-cols-1 gap-5">
        <section aria-label={t.readyBy} class="grid grid-cols-1 gap-2.5">
          <Heading level={3}>{t.readyBy}</Heading>
          <Calendar locale={locale} defaultValue={{ year: 2026, month: 12, day: 29 }} class="max-w-none" />
        </section>
        <Card.Root>
          <Card.Title>{t.noticeTitle}</Card.Title>
          <Card.Description>{t.noticeText}</Card.Description>
          <Card.Footer>
            <Button size="sm" onClick={() => toaster.add({ title: t.told, variant: 'success' })}>
              {t.send}
            </Button>
          </Card.Footer>
        </Card.Root>
        <Card.Root>
          <Card.Title>{t.who}</Card.Title>
          <Listbox.Root aria-label={t.who} defaultValue={t.people[0]}>
            <For each={t.people}>{(name) => <Listbox.Item value={name}>{name}</Listbox.Item>}</For>
          </Listbox.Root>
          <Card.Footer>
            <Button size="lg">{t.give}</Button>
          </Card.Footer>
        </Card.Root>
      </div>
      <Toaster toaster={toaster} />
    </div>
  );
}
