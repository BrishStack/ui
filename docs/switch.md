# Switch

Turns something on or off at once, such as a setting.

```tsx live
import { signal } from '@brishstack/js';
import { Switch } from '@brishstack/ui/switch';

export default () => {
  const [news, setNews] = signal(true);

  return (
    <div class="grid w-full max-w-xs gap-4">
      <Switch checked={news()} onCheckedChange={setNews}>
        Order updates
      </Switch>
      <Switch disabled={!news()}>Also by text message</Switch>
    </div>
  );
};
```

## Good to know

- A switch works at once. For a choice that is sent with a form, use a [Checkbox](checkbox.md).
- The children are its label, before the switch. Without them, name it with `aria-label`.
