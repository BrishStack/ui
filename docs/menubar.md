# Menubar

A row of menus, such as File and View at the top of an editor.

```tsx live
import { signal } from '@brishstack/js';
import { Menubar } from '@brishstack/ui/menubar';

export default () => {
  const [view, setView] = signal('list');

  return (
    <Menubar.Root aria-label="Editor">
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
          <Menubar.RadioGroup value={view()} onValueChange={setView}>
            <Menubar.RadioItem value="list">List</Menubar.RadioItem>
            <Menubar.RadioItem value="grid">Grid</Menubar.RadioItem>
          </Menubar.RadioGroup>
        </Menubar.Content>
      </Menubar.Menu>
    </Menubar.Root>
  );
};
```

## Good to know

- For applications such as an editor. The navigation of a website is a list of links, not a menubar.
- Each `Menu` needs its own `value`.
- The items are those of [DropdownMenu](dropdown-menu.md).

The keys are in the guide of [the primitive](https://github.com/BrishStack/primitives/blob/main/docs/menubar.md).
