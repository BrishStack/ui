// What the source says about each component: its parts, and their props with the comment above each. `guides.mjs` writes
// it into the guides, so that these are never wrong.
import { readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { API } from 'typescript/sync';

const root = fileURLToPath(new URL('..', import.meta.url));
const ALIAS = 2 ** 21;
const OPTIONAL = 2 ** 24;
const CALL = 0;
/** Whole types, with 'one quote'. */
const FLAGS = 1 | (2 ** 28);

export const folders = readdirSync(`${root}src`, { withFileTypes: true })
  .filter((each) => each.isDirectory() && !['internal', 'theme', 'cli', 'theme-scope'].includes(each.name))
  .map(({ name }) => name);

export function readFacts() {
  const api = new API();
  const config = `${root}tsconfig.json`;
  const project = api.createSnapshot({ openProjects: [config] }).getConfiguredProject(config);
  const { checker, program } = project;
  const line = (text) => text.replace(/\s+/g, ' ').trim();
  /** Whether a prop is one of ours, and not one that every element has. */
  const isOurs = (symbol) => symbol.declarations.some(({ path }) => /\/(ui\/src|primitives\/(src|dist))\//.test(path));
  const props = (type) =>
    checker
      .getPropertiesOfType(type)
      .filter((each) => isOurs(each) && !each.name.startsWith('aria-'))
      .map((symbol) => ({
        name: symbol.name,
        about: line(symbol.getDocumentationComment(checker)),
        type: checker.typeToString(checker.getNonNullableType(checker.getTypeOfSymbol(symbol)), undefined, FLAGS),
        default: symbol.getJsDocTags(checker).find(({ name }) => name === 'default')?.text,
        isOptional: !!(symbol.flags & OPTIONAL),
        path: symbol.declarations[0].path,
      }));
  /** The props of a component, or nothing when it is none. */
  const component = (type) => {
    const [signature] = checker.getSignaturesOfType(type, CALL);
    const [first] = signature?.getParameters() ?? [];
    return signature && (first ? props(checker.getTypeOfSymbol(first)) : []);
  };
  const facts = folders.map((name) => {
    const source =
      program.getSourceFile(`${root}src/${name}/index.tsx`) ?? program.getSourceFile(`${root}src/${name}/index.ts`);
    const parts = [];
    for (const symbol of checker.getExportsOfModule(checker.getSymbolAtLocation(source))) {
      if (!/^[A-Z]/.test(symbol.name)) continue;
      const real = symbol.flags & ALIAS ? checker.getAliasedSymbol(symbol) : symbol;
      if (!real.valueDeclaration) continue;
      const type = checker.getTypeOfSymbol(real);
      const own = component(type);
      const about = line(real.getDocumentationComment(checker));
      if (own) parts.push({ name: symbol.name, about, props: own });
      else
        for (const part of checker.getPropertiesOfType(type))
          parts.push({
            name: `${symbol.name}.${part.name}`,
            about: line(part.getDocumentationComment(checker)),
            props: component(checker.getTypeOfSymbol(part)) ?? [],
          });
    }
    return { name, parts };
  });
  api.close?.();
  return facts;
}
