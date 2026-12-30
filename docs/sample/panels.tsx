import { CopyIcon, EditIcon, LinkIcon, TrashIcon } from '@brishstack/icons/jsx';
import {
  AlertDialog,
  Button,
  Checkbox,
  Combobox,
  ConfirmDialog,
  ContextMenu,
  createToaster,
  Drawer,
  DropdownMenu,
  FormField,
  HoverCard,
  IconButton,
  Input,
  Kbd,
  Link,
  Listbox,
  Menubar,
  MultiSelect,
  Popover,
  Sheet,
  SplitButton,
  Text,
  Toaster,
  Tooltip,
} from '../../src/libraries/brishstack/index.js';

const later = () => new Promise((resolve) => setTimeout(resolve, 800));

/** Every panel, menu and list, on one page. The browser tests check this page. */
export const Panels = () => {
  const toaster = createToaster();
  return (
    <div class="grid grid-cols-1 gap-5 p-4">
      <div class="flex flex-wrap items-center gap-3">
        <AlertDialog.Root>
          <AlertDialog.Trigger as={Button}>Leave</AlertDialog.Trigger>
          <AlertDialog.Content>
            <AlertDialog.Title>Leave without saving?</AlertDialog.Title>
            <AlertDialog.Description>Your changes to this order will be lost.</AlertDialog.Description>
            <AlertDialog.Footer>
              <AlertDialog.Cancel as={Button}>Stay</AlertDialog.Cancel>
              <AlertDialog.Action as={Button} variant="primary">
                Leave
              </AlertDialog.Action>
            </AlertDialog.Footer>
          </AlertDialog.Content>
        </AlertDialog.Root>
        <ConfirmDialog
          title="Delete 3 orders?"
          description="They cannot be brought back."
          action="Delete"
          phrase="delete"
          onConfirm={later}
        >
          <ConfirmDialog.Trigger as={Button} variant="danger">
            Delete
          </ConfirmDialog.Trigger>
        </ConfirmDialog>
        <Sheet.Root>
          <Sheet.Trigger as={Button}>Filters</Sheet.Trigger>
          <Sheet.Content>
            <Sheet.Title>Filters</Sheet.Title>
            <Sheet.Body>
              <Checkbox checked>In stock</Checkbox>
              <Checkbox>On sale</Checkbox>
            </Sheet.Body>
            <Sheet.Footer>
              <Sheet.Close as={Button} variant="primary">
                Show 24 teas
              </Sheet.Close>
            </Sheet.Footer>
          </Sheet.Content>
        </Sheet.Root>
        <Drawer.Root>
          <Drawer.Trigger as={Button}>Basket</Drawer.Trigger>
          <Drawer.Content>
            <Drawer.Title>Your basket</Drawer.Title>
            <div class="flex justify-between">
              Assam, 100 g <b>৳420</b>
            </div>
            <Drawer.Close as={Button} variant="primary">
              Check out
            </Drawer.Close>
          </Drawer.Content>
        </Drawer.Root>
        <Button
          onClick={() =>
            toaster.add({
              title: 'Order sent',
              description: 'It arrives on Tuesday.',
              variant: 'success',
              action: { label: 'Undo', onClick: () => toaster.add({ title: 'Order taken back' }) },
            })
          }
        >
          Send
        </Button>
      </div>
      <div class="flex flex-wrap items-center gap-3">
        <Popover.Root>
          <Popover.Trigger as={Button}>Share</Popover.Trigger>
          <Popover.Content>
            <b>Share this list</b>
            <div class="flex gap-2">
              <Input aria-label="Link" readonly value="brish.link/tea" />
              <IconButton label="Copy">
                <CopyIcon />
              </IconButton>
            </div>
          </Popover.Content>
        </Popover.Root>
        <Tooltip.Root openDelay={100}>
          <Tooltip.Trigger as={IconButton} label="Copy link">
            <LinkIcon />
          </Tooltip.Trigger>
          <Tooltip.Content>
            Copy link <Kbd>C</Kbd>
          </Tooltip.Content>
        </Tooltip.Root>
        <HoverCard.Root openDelay={100}>
          <HoverCard.Trigger as={Link} href="#nadia">
            @nadia
          </HoverCard.Trigger>
          <HoverCard.Content>
            <b>Nadia Rahman</b>
            <Text tone="quiet" size="sm">
              Buys for three tea rooms
            </Text>
          </HoverCard.Content>
        </HoverCard.Root>
        <DropdownMenu.Root>
          <DropdownMenu.Trigger as={Button}>Order</DropdownMenu.Trigger>
          <DropdownMenu.Content>
            <DropdownMenu.Item>
              <EditIcon /> Edit <DropdownMenu.Shortcut>E</DropdownMenu.Shortcut>
            </DropdownMenu.Item>
            <DropdownMenu.Item>
              <CopyIcon /> Duplicate <DropdownMenu.Shortcut>D</DropdownMenu.Shortcut>
            </DropdownMenu.Item>
            <DropdownMenu.CheckboxItem checked>Gift wrap</DropdownMenu.CheckboxItem>
            <DropdownMenu.Sub>
              <DropdownMenu.SubTrigger>Move to</DropdownMenu.SubTrigger>
              <DropdownMenu.SubContent>
                <DropdownMenu.Item>Archive</DropdownMenu.Item>
                <DropdownMenu.Item>Next week</DropdownMenu.Item>
              </DropdownMenu.SubContent>
            </DropdownMenu.Sub>
            <DropdownMenu.Separator />
            <DropdownMenu.Item variant="danger">
              <TrashIcon /> Delete
            </DropdownMenu.Item>
          </DropdownMenu.Content>
        </DropdownMenu.Root>
        <SplitButton.Root variant="primary">
          <SplitButton.Action>Publish</SplitButton.Action>
          <SplitButton.Trigger label="More ways to publish" />
          <SplitButton.Content>
            <SplitButton.Item>Schedule for later</SplitButton.Item>
            <SplitButton.Item>Save as draft</SplitButton.Item>
          </SplitButton.Content>
        </SplitButton.Root>
      </div>
      <Menubar.Root aria-label="Editor" class="justify-self-start">
        <Menubar.Menu value="file">
          <Menubar.Trigger>File</Menubar.Trigger>
          <Menubar.Content>
            <Menubar.Item>
              New <Menubar.Shortcut>N</Menubar.Shortcut>
            </Menubar.Item>
            <Menubar.Item>
              Print <Menubar.Shortcut>P</Menubar.Shortcut>
            </Menubar.Item>
          </Menubar.Content>
        </Menubar.Menu>
        <Menubar.Menu value="view">
          <Menubar.Trigger>View</Menubar.Trigger>
          <Menubar.Content>
            <Menubar.RadioGroup value="list">
              <Menubar.RadioItem value="list">List</Menubar.RadioItem>
              <Menubar.RadioItem value="grid">Grid</Menubar.RadioItem>
            </Menubar.RadioGroup>
          </Menubar.Content>
        </Menubar.Menu>
      </Menubar.Root>
      <ContextMenu.Root>
        <ContextMenu.Trigger class="rounded-panel border border-dashed border-edge p-5 text-sm text-quiet">
          Right-click or hold
        </ContextMenu.Trigger>
        <ContextMenu.Content aria-label="Photo">
          <ContextMenu.Item>Open</ContextMenu.Item>
          <ContextMenu.Item>Archive</ContextMenu.Item>
        </ContextMenu.Content>
      </ContextMenu.Root>
      <Listbox.Root aria-label="Size" defaultValue="m">
        <Listbox.Item value="s">Small, 50 g</Listbox.Item>
        <Listbox.Item value="m">Medium, 100 g</Listbox.Item>
        <Listbox.Item value="l">Large, 250 g</Listbox.Item>
      </Listbox.Root>
      <Combobox.Root>
        <FormField as={Combobox.Input} label="Tea" placeholder="Type to find one" />
        <Combobox.Content>
          <Combobox.Item value="dj">Darjeeling</Combobox.Item>
          <Combobox.Item value="cs">Cedar smoked</Combobox.Item>
          <Combobox.Item value="mt">Mint</Combobox.Item>
        </Combobox.Content>
      </Combobox.Root>
      <FormField
        as={MultiSelect}
        label="Add"
        placeholder="Anything to add?"
        defaultValue={['milk', 'honey']}
        options={[
          { value: 'milk', label: 'Milk' },
          { value: 'honey', label: 'Honey' },
          { value: 'ginger', label: 'Ginger' },
        ]}
      />
      <Toaster toaster={toaster} />
    </div>
  );
};
