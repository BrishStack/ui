import {
  BoldIcon,
  BoxIcon,
  FileIcon,
  FolderIcon,
  HomeIcon,
  ItalicIcon,
  LinkIcon,
  SettingsIcon,
  UsersIcon,
} from '@brishstack/icons/jsx';
import type { Renderable } from '@brishstack/js';
import {
  Accordion,
  AspectRatio,
  Avatar,
  AvatarGroup,
  Badge,
  Breadcrumb,
  Button,
  Collapsible,
  DescriptionList,
  EmptyState,
  List,
  NavigationMenu,
  Pagination,
  Progress,
  ScrollArea,
  Sidebar,
  Splitter,
  Stat,
  Stepper,
  Table,
  Tabs,
  Timeline,
  Toolbar,
  TreeView,
} from '../../src/libraries/brishstack/index.js';

const Part = (props: { name: string; wide?: boolean; children: Renderable }) => (
  <section
    class={
      props.wide
        ? 'grid min-w-0 grid-cols-1 content-start gap-3 lg:col-span-2'
        : 'grid min-w-0 grid-cols-1 content-start justify-items-start gap-3'
    }
  >
    <h2 class="text-sm font-semibold text-quiet">{props.name}</h2>
    {props.children}
  </section>
);

const orders = [
  ['1042', 'Nadia Rahman', 'Paid', '৳1,240'],
  ['1041', 'Tomás Vega', 'Packed', '৳860'],
  ['1040', 'Mei Tan', 'Late', '৳2,115'],
] as const;
const tones = { Paid: 'success', Packed: 'info', Late: 'warning' } as const;

/** Everything for navigation and display, on one page. The browser tests check this page. */
export const Display = () => (
  <div class="grid grid-cols-1 gap-x-8 gap-y-9 p-4 lg:grid-cols-3">
    <Part name="NavigationMenu" wide>
      <NavigationMenu.Root aria-label="Main">
        <NavigationMenu.List>
          <NavigationMenu.Item value="shop">
            <NavigationMenu.Trigger>Shop</NavigationMenu.Trigger>
            <NavigationMenu.Content class="sm:grid-cols-[15rem_15rem]">
              <NavigationMenu.Card href="#black" title="Black tea" description="Assam, Darjeeling and blends" />
              <NavigationMenu.Card href="#green" title="Green tea" description="Sencha and gunpowder" />
              <NavigationMenu.Card href="#pots" title="Pots" description="Clay, glass and iron" />
              <NavigationMenu.Card href="#gifts" title="Gifts" description="Boxes that are ready to send" />
            </NavigationMenu.Content>
          </NavigationMenu.Item>
          <NavigationMenu.Item>
            <NavigationMenu.Link href="#journal" active>
              Journal
            </NavigationMenu.Link>
          </NavigationMenu.Item>
          <NavigationMenu.Item value="help">
            <NavigationMenu.Trigger>Help</NavigationMenu.Trigger>
            <NavigationMenu.Content class="sm:grid-cols-[15rem]">
              <NavigationMenu.Card href="#delivery" title="Delivery" />
              <NavigationMenu.Card href="#returns" title="Returns" />
            </NavigationMenu.Content>
          </NavigationMenu.Item>
        </NavigationMenu.List>
      </NavigationMenu.Root>
    </Part>
    <Part name="Breadcrumb">
      <Breadcrumb.Root>
        <Breadcrumb.Link href="#shop">Shop</Breadcrumb.Link>
        <Breadcrumb.Link href="#black">Black tea</Breadcrumb.Link>
        <Breadcrumb.Page>Assam</Breadcrumb.Page>
      </Breadcrumb.Root>
    </Part>
    <Part name="Stepper" wide>
      <Stepper
        aria-label="Order"
        current={2}
        steps={[
          { title: 'Basket', description: '3 items' },
          { title: 'Delivery', description: 'Where to?' },
          { title: 'Payment', description: 'Card or bKash' },
        ]}
      />
    </Part>
    <Part name="Pagination">
      <Pagination count={12} defaultPage={3} />
    </Part>
    <Part name="Sidebar">
      <Sidebar.Root aria-label="Shop office" class="h-88">
        <Sidebar.Header>Tea house</Sidebar.Header>
        <Sidebar.Group>
          <Sidebar.Item href="#home">
            <HomeIcon /> Home
          </Sidebar.Item>
          <Sidebar.Item href="#orders" active>
            <BoxIcon /> Orders <Sidebar.Badge>8</Sidebar.Badge>
          </Sidebar.Item>
          <Sidebar.Item href="#people">
            <UsersIcon /> Customers
          </Sidebar.Item>
        </Sidebar.Group>
        <Sidebar.Group label="Shop">
          <Sidebar.Item href="#settings">
            <SettingsIcon /> Settings
          </Sidebar.Item>
        </Sidebar.Group>
        <Sidebar.Footer>
          <Avatar size="sm" name="Nadia Rahman" /> Nadia
        </Sidebar.Footer>
      </Sidebar.Root>
    </Part>
    <Part name="Tabs and DescriptionList">
      <Tabs.Root defaultValue="details">
        <Tabs.List aria-label="Assam">
          <Tabs.Trigger value="details">Details</Tabs.Trigger>
          <Tabs.Trigger value="brewing">Brewing</Tabs.Trigger>
          <Tabs.Trigger value="reviews">Reviews</Tabs.Trigger>
        </Tabs.List>
        <Tabs.Content value="details">
          <DescriptionList.Root>
            <DescriptionList.Term>Origin</DescriptionList.Term>
            <DescriptionList.Details>Assam, India</DescriptionList.Details>
            <DescriptionList.Term>Picked</DescriptionList.Term>
            <DescriptionList.Details>June 2026</DescriptionList.Details>
            <DescriptionList.Term>Weight</DescriptionList.Term>
            <DescriptionList.Details>100 g</DescriptionList.Details>
          </DescriptionList.Root>
        </Tabs.Content>
        <Tabs.Content value="brewing">Four minutes in water that has just boiled.</Tabs.Content>
        <Tabs.Content value="reviews">No reviews yet.</Tabs.Content>
      </Tabs.Root>
      <Progress label="Uploading photos" value={6} max={10} getValueLabel={(value, max) => `${value} of ${max}`} />
      <Progress label="Saving" />
      <Collapsible.Root>
        <Collapsible.Trigger as={Button} size="sm">
          Delivery notes
        </Collapsible.Trigger>
        <Collapsible.Content>
          <p class="pt-2 text-quiet">Leave it with the neighbour on the left.</p>
        </Collapsible.Content>
      </Collapsible.Root>
    </Part>
    <Part name="Accordion">
      <Accordion.Root defaultValue="long">
        <Accordion.Item value="long">
          <Accordion.Trigger>How long does delivery take?</Accordion.Trigger>
          <Accordion.Content>Two to three days in Dhaka, and up to five elsewhere.</Accordion.Content>
        </Accordion.Item>
        <Accordion.Item value="back">
          <Accordion.Trigger>Can I send tea back?</Accordion.Trigger>
          <Accordion.Content>Yes, within 14 days, if the bag is closed.</Accordion.Content>
        </Accordion.Item>
        <Accordion.Item value="keep">
          <Accordion.Trigger>How do I keep it fresh?</Accordion.Trigger>
          <Accordion.Content>In a closed tin, away from light.</Accordion.Content>
        </Accordion.Item>
      </Accordion.Root>
    </Part>
    <Part name="Table" wide>
      <Table.Root aria-label="Orders">
        <Table.Header>
          <Table.Row>
            <Table.Head>Order</Table.Head>
            <Table.Head>Customer</Table.Head>
            <Table.Head>State</Table.Head>
            <Table.Head class="text-end">Total</Table.Head>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {orders.map(([id, name, state, total]) => (
            <Table.Row>
              <Table.Cell>{id}</Table.Cell>
              <Table.Cell class="whitespace-nowrap">{name}</Table.Cell>
              <Table.Cell>
                <Badge variant={tones[state]}>{state}</Badge>
              </Table.Cell>
              <Table.Cell class="text-end">{total}</Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
        <Table.Footer>
          <Table.Row>
            <Table.Cell colspan={3}>Total</Table.Cell>
            <Table.Cell class="text-end">৳4,215</Table.Cell>
          </Table.Row>
        </Table.Footer>
      </Table.Root>
    </Part>
    <Part name="Stat">
      <div class="grid w-full grid-cols-2 gap-5">
        <Stat label="Sales this week" value="৳48,200" change="12% more" trend="up" />
        <Stat label="Refunds" value="9" change="3 more" trend="up" tone="danger" />
      </div>
    </Part>
    <Part name="List">
      <List.Root>
        <List.Link href="#nadia">
          <Avatar name="Nadia Rahman" status="Online" />
          <List.Content title="Nadia Rahman" description="3 orders, last one today" />
        </List.Link>
        <List.Link href="#tomas">
          <Avatar name="Tomás Vega" />
          <List.Content title="Tomás Vega" description="1 order" />
        </List.Link>
        <List.Item>
          <Avatar name="Mei Tan" tone="info" />
          <List.Content title="Mei Tan" description="Invited yesterday" />
          <Button size="sm">Remind</Button>
        </List.Item>
      </List.Root>
    </Part>
    <Part name="Timeline">
      <Timeline.Root>
        <Timeline.Item title="Order placed" time="Monday, 18:02" />
        <Timeline.Item title="Packed" time="Today, 9:10" />
        <Timeline.Item title="On its way" time="Today, 11:45" current>
          <p class="mt-1">The driver is in Mirpur.</p>
        </Timeline.Item>
      </Timeline.Root>
    </Part>
    <Part name="TreeView">
      <TreeView.Root aria-label="Files" defaultExpanded={['photos']} defaultValue="assam">
        <TreeView.Item value="photos" label="Photos" icon={<FolderIcon />}>
          <TreeView.Item value="assam" label="assam.jpg" icon={<FileIcon />} />
          <TreeView.Item value="sencha" label="sencha.jpg" icon={<FileIcon />} />
        </TreeView.Item>
        <TreeView.Item value="invoices" label="Invoices" icon={<FolderIcon />}>
          <TreeView.Item value="june" label="june.pdf" icon={<FileIcon />} />
        </TreeView.Item>
      </TreeView.Root>
    </Part>
    <Part name="Avatar and AvatarGroup">
      <div class="flex flex-wrap items-center gap-3">
        <Avatar size="sm" name="Mei Tan" />
        <Avatar name="Nadia Rahman" status="Online" />
        <Avatar size="lg" name="কৃষ্ণা দে" tone="success" />
        <Avatar />
      </div>
      <AvatarGroup role="group" aria-label="Team">
        <Avatar name="Nadia Rahman" />
        <Avatar name="Tomás Vega" tone="warning" />
        <Avatar name="Mei Tan" tone="info" />
        <Avatar name="5 more">+5</Avatar>
      </AvatarGroup>
    </Part>
    <Part name="Toolbar">
      <Toolbar.Root aria-label="Text">
        <Toolbar.Button aria-label="Bold" aria-pressed="true">
          <BoldIcon />
        </Toolbar.Button>
        <Toolbar.Button aria-label="Italic" aria-pressed="false">
          <ItalicIcon />
        </Toolbar.Button>
        <Toolbar.Separator />
        <Toolbar.Button aria-label="Insert link">
          <LinkIcon />
        </Toolbar.Button>
        <Toolbar.Link href="#help">Help</Toolbar.Link>
      </Toolbar.Root>
    </Part>
    <Part name="ScrollArea">
      <ScrollArea aria-label="Regions" class="h-32 w-full p-3">
        {['Assam', 'Darjeeling', 'Nilgiri', 'Sylhet', 'Uva', 'Yunnan', 'Uji', 'Alishan'].map((region) => (
          <p class="py-1">{region}</p>
        ))}
      </ScrollArea>
    </Part>
    <Part name="Splitter">
      <Splitter.Root class="h-32" defaultSize={35}>
        <Splitter.Panel class="p-3">Folders</Splitter.Panel>
        <Splitter.Handle aria-label="Width of folders" />
        <Splitter.Panel class="p-3">Messages</Splitter.Panel>
      </Splitter.Root>
    </Part>
    <Part name="AspectRatio">
      <AspectRatio ratio={16 / 9}>
        <span class="text-sm text-quiet">16 by 9</span>
      </AspectRatio>
    </Part>
    <Part name="EmptyState">
      <EmptyState.Root>
        <BoxIcon class="text-quiet" />
        <EmptyState.Title>No orders yet</EmptyState.Title>
        <EmptyState.Description>Share your shop, and the first order will show up here.</EmptyState.Description>
        <EmptyState.Actions>
          <Button variant="primary">Copy the link</Button>
        </EmptyState.Actions>
      </EmptyState.Root>
    </Part>
  </div>
);
