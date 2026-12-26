// The examples of the Components view are those of the guides: `docs/button.md?example` is the first live one in it.
import { readFileSync } from 'node:fs';
import { basename } from 'node:path';

export function exampleIn(guide: string, component: string): string {
  const [, code] = /^```tsx live\b.*\r?\n([\s\S]*?)^```/m.exec(guide) ?? [];
  if (!code) throw new Error(`docs/${component}.md has no live example`);
  return code;
}

const ENDING = '.tsx?example';

export const guideExamples = () => ({
  name: 'guide-examples',
  enforce: 'pre' as const,
  resolveId(this: { resolve(id: string, from?: string): Promise<{ id: string } | null> }, id: string, from?: string) {
    if (!id.endsWith('.md?example')) return;
    // With `.tsx` in its name it is compiled like any other file. With the query, Vite does not look for it on the disk.
    return this.resolve(id.replace('?example', ''), from).then((guide) => guide && `${guide.id}${ENDING}`);
  },
  load(this: { addWatchFile(id: string): void }, id: string) {
    if (!id.endsWith(ENDING)) return;
    const guide = id.slice(0, -ENDING.length);
    this.addWatchFile(guide);
    return exampleIn(readFileSync(guide, 'utf8'), basename(guide, '.md'));
  },
});
