import { Button } from '../src/button/index.js';
import { Dialog } from '../src/dialog/index.js';

// Checked by `npm run typecheck`: each line below must be an error, or the comment above it is one.
export const typeErrors = () => [
  // @ts-expect-error not a variant
  <Button variant="loud">x</Button>,
  // @ts-expect-error a button has no href
  <Button href="/shop">x</Button>,
  // @ts-expect-error not a variant, reached through `as`
  <Dialog.Trigger as={Button} variant="loud" />,
  <Button onClick={(event) => event.clientX}>the event is typed</Button>,
];
