# On a server

Send the page as finished HTML. People see it before any script has run, and search engines can read it.

You do not always need this. An app behind a sign-in works well without it, and is simpler.

Have a project from [Start](https://ui.brishstack.com/docs/start) first. Four files make the rest.

## 1. The page

Nothing in it is special. The server and the browser both draw it:

```tsx src/App.tsx
import { signal } from '@brishstack/js';
import { Button } from '@brishstack/ui/button';
import { FormField } from '@brishstack/ui/form-field';

export function App() {
  const [cups, setCups] = signal(0);

  return (
    <main class="grid max-w-sm gap-4 p-6">
      <FormField label="Your name" name="name" />
      <Button onClick={() => setCups(cups() + 1)}>Cups: {cups()}</Button>
    </main>
  );
}
```

## 2. Draw it on the server

```tsx src/server.tsx
import { renderToString } from '@brishstack/web/server';
import { App } from './App';

export const draw = () => renderToString(() => <App />);
```

## 3. Take it over in the browser

`hydrate` stands where `render` stood. It keeps the elements that are there, with what someone has typed by then, and makes the buttons work.

```tsx src/main.tsx
import { hydrate } from '@brishstack/web/hydrate';
import { App } from './App';
import './app.css';

hydrate(() => <App />, document.getElementById('app')!);
```

```html index.html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Tea</title>
  </head>
  <body>
    <div id="app"><!--app--></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

## 4. Send it

Any server will do. This one is plain Node:

```js server.js check=no
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { draw } from './dist/server/server.js';

const page = await readFile('dist/client/index.html', 'utf8');
const types = { js: 'text/javascript', css: 'text/css' };

createServer(async (request, response) => {
  const [, file] = /^\/assets\/([\w-]+\.(?:js|css))$/.exec(request.url) ?? [];
  if (file) {
    response.setHeader('content-type', types[file.split('.').pop()]);
    response.end(await readFile(`dist/client/assets/${file}`).catch(() => ''));
    return;
  }
  response.setHeader('content-type', 'text/html');
  try {
    response.end(page.replace('<!--app-->', () => draw()));
  } catch (error) {
    console.error(error);
    response.statusCode = 500;
    response.end('Something went wrong.');
  }
}).listen(3000);
```

Keep the `try`. In Node, one error that nobody catches ends the server for all people.

Build it twice, for the browser and for the server, and start it:

```sh
npx vite build --outDir dist/client
npx vite build --ssr src/server.tsx --outDir dist/server
node server.js
```

Open http://localhost:3000. Look at the source of the page: your name field and the button are in it.

## Before the script runs

The page has its look, and links and plain fields work. The rest waits for the script. Three things look different until then:

- **Windows are not there.** Dialogs, menus and lists are drawn in the browser, also with `defaultOpen`.
- **`Select` shows the value, not its text**, because the text stands in the list. Is the value a code, such as `BD`? Hold it yourself and write the text: `<Select.Trigger>{names[country()]}</Select.Trigger>`.
- **`Carousel` has no dots yet**, and its slides no numbers.

## Without Vite

The components have files of their own for a server. The Vite plugin takes them by itself. Elsewhere, say so:

| With | Write |
| --- | --- |
| esbuild | `brishstack({ generate: 'server' })` |
| Bun | `bun --conditions=brishstack-server server.js` |
| only Node, no JSX | `node --conditions=brishstack-server server.js` |

## It does not work

| You see | Why |
| --- | --- |
| `document is not defined` | The files for the browser ran on the server. Is `brishstack()` in your `vite.config`? Without Vite, see the table above. If your code uses `document` or `window`, do that in `onMount` |
| The page is there, but no button works | The script did not run. Look in the console of the browser, and for `<script type="module">` in the page |
| What someone typed is gone when the script runs | Give the field a `name` |

[Server rendering](https://js.brishstack.com/docs/server) in the js guides has the rest: data, and a page that arrives in parts.
