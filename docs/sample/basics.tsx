import { BoldIcon, EditIcon, PlusIcon, TakaIcon } from '@brishstack/icons/jsx';
import {
  Alert,
  Badge,
  Button,
  ButtonGroup,
  Card,
  Checkbox,
  Form,
  FormField,
  Heading,
  IconButton,
  InputGroup,
  NativeSelect,
  PasswordInput,
  Textarea,
  Kbd,
  Link,
  RadioGroup,
  SearchInput,
  SegmentedControl,
  Separator,
  Skeleton,
  Slider,
  Spinner,
  Switch,
  Text,
  Toggle,
  ToggleGroup,
} from '../../src/libraries/brishstack/index.js';

/** Every basic and form component, on one page. The browser tests check this page. */
export const Basics = () => (
  <div class="grid gap-5 p-4">
    <Heading level={1}>Your order</Heading>
    <Text tone="quiet">
      Read{' '}
      <Link href="https://example.com" external>
        the terms
      </Link>
      , or press <Kbd>Esc</Kbd>.
    </Text>
    <div class="flex flex-wrap items-center gap-3">
      <IconButton label="Add" variant="primary">
        <PlusIcon />
      </IconButton>
      <IconButton label="Edit">
        <EditIcon />
      </IconButton>
      <ButtonGroup aria-label="Order">
        <Button>Copy</Button>
        <Button>Move</Button>
        <Button>Archive</Button>
      </ButtonGroup>
      {(['neutral', 'primary', 'outline', 'success', 'warning', 'danger', 'info'] as const).map((variant) => (
        <Badge variant={variant}>{variant}</Badge>
      ))}
    </div>
    {(['info', 'success', 'warning', 'danger'] as const).map((variant) => (
      <Alert.Root variant={variant}>
        <Alert.Title>{variant}</Alert.Title>
        <Alert.Description>Your card was not charged.</Alert.Description>
      </Alert.Root>
    ))}
    <Card.Root>
      <Card.Title as="h2">Darjeeling</Card.Title>
      <Card.Description>First flush, 100 g.</Card.Description>
      <Form.Root>
        <Form.Row>
          <FormField label="Name" placeholder="Your name" />
          <FormField label="Phone" hint="optional" error="Enter all 11 digits." />
        </Form.Row>
        <FormField as={NativeSelect} label="Country">
          <option>Bangladesh</option>
        </FormField>
        <FormField as={Textarea} label="Note" description="For the driver." />
        <FormField as={PasswordInput} label="Password" strength={{ score: 3, text: 'Good. Longer is stronger.' }} />
        <SearchInput aria-label="Search" value="jasmine" />
        <InputGroup.Root>
          <InputGroup.Addon>
            <TakaIcon />
          </InputGroup.Addon>
          <InputGroup.Input aria-label="Price" value="1250" />
          <InputGroup.Addon>BDT</InputGroup.Addon>
        </InputGroup.Root>
        <Checkbox checked>Gift wrap</Checkbox>
        <Checkbox checked="indeterminate">All items</Checkbox>
        <Checkbox>Add a note</Checkbox>
        <Switch checked>Order updates</Switch>
        <Switch>Offers by email</Switch>
        <RadioGroup.Root aria-label="Delivery" defaultValue="home">
          <RadioGroup.Item value="home" description="2 to 3 days">
            Home delivery
          </RadioGroup.Item>
          <RadioGroup.Item value="shop" description="Ready today">
            Pick up
          </RadioGroup.Item>
        </RadioGroup.Root>
      </Form.Root>
    </Card.Root>
    <SegmentedControl.Root aria-label="Range" defaultValue="week" class="justify-self-start">
      <SegmentedControl.Item value="day">Day</SegmentedControl.Item>
      <SegmentedControl.Item value="week">Week</SegmentedControl.Item>
    </SegmentedControl.Root>
    <ToggleGroup.Root type="multiple" aria-label="Style" defaultValue={['b']} class="justify-self-start">
      <ToggleGroup.Item value="b" aria-label="Bold">
        <BoldIcon />
      </ToggleGroup.Item>
    </ToggleGroup.Root>
    <Toggle defaultPressed class="justify-self-start">
      Pinned
    </Toggle>
    <Slider label={['Lowest price', 'Highest price']} defaultValue={[22, 68]} />
    <Separator />
    <Spinner />
    <Skeleton />
  </div>
);
