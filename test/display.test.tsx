import { signal } from '@brishstack/js';
import { render } from '@brishstack/web';
import { afterEach, expect, test, vi } from 'vitest';
import {
  Accordion,
  Avatar,
  Breadcrumb,
  Collapsible,
  List,
  NavigationMenu,
  Pagination,
  Progress,
  Sidebar,
  Stat,
  Stepper,
  Table,
  Tabs,
  Timeline,
  Toolbar,
  TreeView,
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
const texts = (selector: string) => all(selector).map((el) => el.textContent);

test('Tabs show one panel, and the chosen tab is marked', () => {
  mount(() => (
    <Tabs.Root defaultValue="a">
      <Tabs.List aria-label="Tea">
        <Tabs.Trigger value="a">Details</Tabs.Trigger>
        <Tabs.Trigger value="b">Reviews</Tabs.Trigger>
      </Tabs.List>
      <Tabs.Content value="a">one</Tabs.Content>
      <Tabs.Content value="b">two</Tabs.Content>
    </Tabs.Root>
  ));
  all('[role=tab]')[1]?.click();
  expect($('[role=tabpanel]').textContent).toBe('two');
  expect(all('[role=tab]')[1]?.getAttribute('data-state')).toBe('active');
});

test('Accordion: the trigger brings its heading, at the level the page needs', () => {
  mount(() => (
    <Accordion.Root defaultValue="a">
      <Accordion.Item value="a">
        <Accordion.Trigger>First</Accordion.Trigger>
        <Accordion.Content>one</Accordion.Content>
      </Accordion.Item>
      <Accordion.Item value="b">
        <Accordion.Trigger level={2}>Second</Accordion.Trigger>
        <Accordion.Content>two</Accordion.Content>
      </Accordion.Item>
    </Accordion.Root>
  ));
  expect($('h3 > button').getAttribute('aria-expanded')).toBe('true');
  $('h2 > button').click();
  expect($('[role=region]').textContent).toBe('two');
});

test('Collapsible opens and closes', () => {
  mount(() => (
    <Collapsible.Root>
      <Collapsible.Trigger>Show</Collapsible.Trigger>
      <Collapsible.Content>tea</Collapsible.Content>
    </Collapsible.Root>
  ));
  $('button').click();
  expect($('div').textContent).toContain('tea');
});

test('Progress is named by its label, and says how far it is in the same words as on screen', () => {
  mount(() => (
    <>
      <Progress label="Uploading photos" value={6} max={10} getValueLabel={(value, max) => `${value} of ${max}`} />
      <Progress aria-label="Saving" />
    </>
  ));
  const [bar, waiting] = all('[role=progressbar]') as [HTMLElement, HTMLElement];
  expect(document.getElementById(bar.getAttribute('aria-labelledby') as string)?.textContent).toBe('Uploading photos');
  expect(bar.getAttribute('aria-valuetext')).toBe('6 of 10');
  expect($('div').textContent).toContain('6 of 10');
  expect((bar.firstElementChild as HTMLElement).style.width).toBe('60%');
  expect(waiting.getAttribute('data-state')).toBe('indeterminate');
  expect(waiting.hasAttribute('aria-valuenow')).toBe(false);
});

test('Avatar: initials in any script, an icon without a name, and the status in its name', () => {
  mount(() => (
    <>
      <Avatar name="Nadia Binte Rahman" status="Online" />
      <Avatar name="কৃষ্ণা দে" />
      <Avatar name="Mei" />
      <Avatar />
      <Avatar name="5 more">+5</Avatar>
    </>
  ));
  const avatars = all('[data-part=avatar]');
  expect(avatars.map((a) => a.textContent)).toEqual(['NR', 'কৃদে', 'M', '', '+5']);
  expect(avatars[0]?.getAttribute('role')).toBe('img');
  expect(avatars[0]?.getAttribute('aria-label')).toBe('Nadia Binte Rahman, Online');
  // Without a name it is decoration.
  expect(avatars[3]?.getAttribute('aria-hidden')).toBe('true');
  expect(avatars[3]?.querySelector('svg')).not.toBeNull();
});

test('Avatar shows the picture once it is there, and the initials if it fails', () => {
  mount(() => <Avatar name="Tomás Vega" src="/t.jpg" />);
  const img = $('img') as HTMLImageElement;
  expect($('[data-part=avatar]').textContent).toBe('TV');
  img.dispatchEvent(new Event('load'));
  expect($('[data-part=avatar]').textContent).toBe('');
  img.dispatchEvent(new Event('error'));
  expect($('[data-part=avatar]').textContent).toBe('TV');
});

test('Pagination is named, marks the page, and moves', () => {
  const onPageChange = vi.fn();
  mount(() => <Pagination count={9} defaultPage={2} onPageChange={onPageChange} />);
  expect($('nav').getAttribute('aria-label')).toBe('Pages');
  expect($('[aria-current=page]').getAttribute('aria-label')).toBe('Page 2');
  $('[aria-label="Next page"]').click();
  expect(onPageChange).toHaveBeenCalledWith(3);
  $('[aria-label="Page 9"]').click();
  expect($('[aria-label="Next page"]').getAttribute('aria-disabled')).toBe('true');
});

test('Pagination with href makes links, except where there is nowhere to go', () => {
  mount(() => (
    <Pagination
      count={3}
      page={1}
      href={(page) => `?page=${page}`}
      labels={{ root: 'পাতা', page: (n) => `পাতা ${n}`, next: 'পরের', previous: 'আগের' }}
    />
  ));
  expect(all('nav a').map((a) => a.getAttribute('href'))).toEqual([null, '?page=1', '?page=2', '?page=3', '?page=2']);
  expect(all('nav a').some((a) => a.hasAttribute('type'))).toBe(false);
  expect($('[aria-label="আগের"]').getAttribute('aria-disabled')).toBe('true');
});

test('Breadcrumb is a named list of links that ends with this page', () => {
  mount(() => (
    <Breadcrumb.Root>
      <Breadcrumb.Link href="/">Shop</Breadcrumb.Link>
      <Breadcrumb.Page>Assam</Breadcrumb.Page>
    </Breadcrumb.Root>
  ));
  expect($('nav').getAttribute('aria-label')).toBe('Breadcrumb');
  expect(texts('nav > ol > li')).toEqual(['Shop', 'Assam']);
  expect($('[aria-current=page]').textContent).toBe('Assam');
});

test('Stepper says which steps are done and which is now', () => {
  const [step, setStep] = signal(2);
  mount(() => (
    <Stepper
      current={step()}
      aria-label="Order"
      steps={[{ title: 'Basket', description: '3 items' }, { title: 'Delivery' }, { title: 'Payment' }]}
    />
  ));
  expect($('ol').getAttribute('aria-label')).toBe('Order');
  expect($('[aria-current=step]').textContent).toContain('Delivery');
  expect(all('li')[0]?.textContent).toContain('Done');
  setStep(4);
  expect($('[aria-current=step]')).toBeNull();
  expect(all('li').every((li) => li.dataset.state === 'done')).toBe(true);
});

test('Sidebar and NavigationMenu mark the page you are on, for everyone', () => {
  mount(() => (
    <>
      <Sidebar.Root aria-label="Shop">
        <Sidebar.Group label="Work">
          <Sidebar.Item href="/orders" active>
            Orders <Sidebar.Badge>8</Sidebar.Badge>
          </Sidebar.Item>
          <Sidebar.Item href="/people">Customers</Sidebar.Item>
        </Sidebar.Group>
      </Sidebar.Root>
      <NavigationMenu.Root aria-label="Main">
        <NavigationMenu.List>
          <NavigationMenu.Item value="shop">
            <NavigationMenu.Trigger>Shop</NavigationMenu.Trigger>
            <NavigationMenu.Content>
              <NavigationMenu.Card href="/black" title="Black tea" description="Assam" />
            </NavigationMenu.Content>
          </NavigationMenu.Item>
          <NavigationMenu.Item>
            <NavigationMenu.Link href="/journal" active>
              Journal
            </NavigationMenu.Link>
          </NavigationMenu.Item>
        </NavigationMenu.List>
      </NavigationMenu.Root>
    </>
  ));
  expect(texts('[aria-current=page]')).toEqual(['Orders 8', 'Journal']);
  const group = $('nav ul');
  expect(document.getElementById(group.getAttribute('aria-labelledby') as string)?.textContent).toBe('Work');
  all('nav button')[0]?.click();
  expect($('a[href="/black"]').textContent).toBe('Black teaAssam');
});

test('Toolbar is one tab stop, and a pressed button says so', () => {
  mount(() => (
    <Toolbar.Root aria-label="Text">
      <Toolbar.Button aria-label="Bold" aria-pressed="true">
        b
      </Toolbar.Button>
      <Toolbar.Separator />
      <Toolbar.Button aria-label="Link">l</Toolbar.Button>
    </Toolbar.Root>
  ));
  expect(all('button').map((b) => b.tabIndex)).toEqual([0, -1]);
  expect($('[role=separator]').className).toContain('w-px');
});

test('TreeView: a branch has an arrow, a leaf does not, and both can have an icon', () => {
  mount(() => (
    <TreeView.Root aria-label="Files" defaultExpanded={['tea']}>
      <TreeView.Item value="tea" label="Tea" icon={<i>t</i>}>
        <TreeView.Item value="assam" label="Assam" />
      </TreeView.Item>
    </TreeView.Root>
  ));
  const [branch, leaf] = all('[data-tree-row]') as [HTMLElement, HTMLElement];
  expect(branch.querySelectorAll('svg').length).toBe(1);
  expect(branch.querySelector('i')).not.toBeNull();
  expect(leaf.querySelector('svg')).toBeNull();
  expect(leaf.closest('li')?.hasAttribute('aria-expanded')).toBe(false);
});

test('Table, List, Timeline and Stat keep their meaning without their looks', () => {
  mount(() => (
    <>
      <Table.Root aria-label="Orders">
        <Table.Header>
          <Table.Row>
            <Table.Head>Order</Table.Head>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          <Table.Row>
            <Table.Cell>1042</Table.Cell>
          </Table.Row>
        </Table.Body>
      </Table.Root>
      <List.Root>
        <List.Item>
          <List.Content title="Nadia" description="3 orders" />
        </List.Item>
        <List.Link href="/t">Tomás</List.Link>
      </List.Root>
      <Timeline.Root>
        <Timeline.Item current title="Packed" time="Today, 9:10" />
      </Timeline.Root>
      <Stat label="Sales" value="৳48,200" change="12% more" trend="up" />
      <Stat label="Refunds" value="9" change="3 more" trend="up" tone="danger" />
    </>
  ));
  expect($('table').getAttribute('aria-label')).toBe('Orders');
  expect($('th').getAttribute('scope')).toBe('col');
  expect($('ul > li > a').textContent).toBe('Tomás');
  expect($('ol > li').getAttribute('aria-current')).toBe('true');
  const [good, bad] = all('[data-part=change]') as [HTMLElement, HTMLElement];
  expect(good.className).toContain('text-success-text');
  expect(bad.className).toContain('text-danger-text');
});
