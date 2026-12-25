# Checkbox

A box to tick: a yes or no in a form, or any number of things in a list.

```tsx live
import { For, signal } from '@brishstack/js';
import { Checkbox } from '@brishstack/ui/checkbox';

const extras = ['Gift wrap', 'A card with your words'];

export default () => {
  const [chosen, setChosen] = signal(['Gift wrap']);
  const all = () => chosen().length === extras.length;

  return (
    <div class="grid gap-3">
      <Checkbox
        checked={all() || (chosen().length > 0 && 'indeterminate')}
        onCheckedChange={(on) => setChosen(on ? extras : [])}
      >
        Make it a gift
      </Checkbox>
      <For each={extras}>
        {(extra) => (
          <Checkbox
            class="ms-7"
            checked={chosen().includes(extra)}
            onCheckedChange={(on) =>
              setChosen(
                on
                  ? [...chosen(), extra]
                  : chosen().filter((other) => other !== extra),
              )
            }
          >
            {extra}
          </Checkbox>
        )}
      </For>
    </div>
  );
};
```

## Good to know

- The children are its label. Without them, name it with `aria-label`.
- Give it a `name` to take part in a form.
- `class` is for the outside.
- For something that works at once, without a form, use a [Switch](switch.md).
