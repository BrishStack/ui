import { SearchIcon } from '@brishstack/icons/jsx';
import { render } from '@brishstack/web';
import { Button } from '../../src/libraries/brishstack/button/index.js';
import { Dialog } from '../../src/libraries/brishstack/dialog/index.js';
import { Select } from '../../src/libraries/brishstack/select/index.js';
import { ThemeScope } from '../../src/libraries/brishstack/theme-scope/index.js';
import { Advanced } from './advanced.js';
import { Basics } from './basics.js';
import { Display } from './display.js';
import { Panels } from './panels.js';
import './app.css';

const variants = ['primary', 'outline', 'soft', 'ghost', 'danger'] as const;

const Buttons = () => (
  <section class="grid gap-4">
    <h2 class="font-heading text-lg font-semibold">Button</h2>
    <div class="flex flex-wrap items-center gap-3">
      {variants.map((variant) => (
        <Button variant={variant}>{variant}</Button>
      ))}
    </div>
    <div class="flex flex-wrap items-center gap-3">
      <Button size="sm">Small</Button>
      <Button>Medium</Button>
      <Button size="lg">Large</Button>
      <Button>
        <SearchIcon /> Search
      </Button>
      <Button variant="primary" loading>
        Saving
      </Button>
      <Button disabled>Disabled</Button>
    </div>
  </section>
);

const EditProfile = () => (
  <section class="grid gap-4 justify-items-start">
    <h2 class="font-heading text-lg font-semibold">Dialog</h2>
    <Dialog.Root>
      <Dialog.Trigger as={Button}>Edit profile</Dialog.Trigger>
      <Dialog.Content>
        <Dialog.Title>Edit profile</Dialog.Title>
        <Dialog.Description>Everyone on the team sees this.</Dialog.Description>
        <Dialog.Body>
          <Roast />
        </Dialog.Body>
        <Dialog.Footer>
          <Dialog.Close as={Button}>Cancel</Dialog.Close>
          <Dialog.Close as={Button} variant="primary">
            Save changes
          </Dialog.Close>
        </Dialog.Footer>
      </Dialog.Content>
    </Dialog.Root>
  </section>
);

const Roast = () => (
  <Select.Root defaultValue="medium">
    <Select.Trigger aria-label="Roast" class="w-60" />
    <Select.Content>
      <Select.Item value="light">Light</Select.Item>
      <Select.Item value="medium">Medium</Select.Item>
      <Select.Item value="dark">Dark</Select.Item>
      <Select.Item value="decaf" disabled>
        Decaf, sold out
      </Select.Item>
    </Select.Content>
  </Select.Root>
);

const Page = () => (
  <div class="grid gap-10 p-8">
    <Buttons />
    <EditProfile />
    <section class="grid gap-4">
      <h2 class="font-heading text-lg font-semibold">Select</h2>
      <Roast />
    </section>
    <Advanced />
    <Panels />
    <Display />
    <Basics />
  </div>
);

render(
  () => (
    <div class="grid lg:grid-cols-2">
      <ThemeScope class="light">
        <Page />
      </ThemeScope>
      <ThemeScope class="dark">
        <Page />
      </ThemeScope>
    </div>
  ),
  document.getElementById('app') as HTMLElement,
);
