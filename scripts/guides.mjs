// Writes the second half of each guide from the source: its parts, props and keys, and what to change its look with.
//   npm run guides            after a change of a component
//   npm run guides -- --check says which guides are not up to date, or miss words
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { readFacts } from './facts.mjs';
import { readLook } from './looks.mjs';
import * as words from './words.mjs';

const at = (path) => fileURLToPath(new URL(path, import.meta.url));
const MARK = '<!-- Written by `npm run guides`. Change `scripts/words.mjs`, or the comments in the source. -->';
const SOURCE = 'https://github.com/BrishStack/ui/blob/main/src/libraries/brishstack';
/** Every part has these. A sentence says so once. */
const COMMON = new Set(['as', 'render', 'class']);
const SIZES = ['sm', 'md', 'lg', 'xl'];

const missing = [];
const code = (text) => `\`${text}\``;
const cell = (text) => text.replaceAll('|', '\\|');
const table = (head, rows) =>
  [head, head.map(() => '---'), ...rows].map((row) => `| ${row.map(cell).join(' | ')} |`).join('\n');

/** A type as people read it. */
function kind(type) {
  if (type === 'Placement') return '`top`, `right`, `bottom`, `left`, each also with `-start` or `-end`';
  if (type.includes('readonly Renderable[]'))
    return type.includes('=> Renderable) =>') ? 'a function' : 'text or elements';
  const names = type.split(' | ');
  if (names.every((name) => /^'[^']*'$/.test(name))) {
    const sizes = names.map((name) => SIZES.indexOf(name.slice(1, -1)));
    if (!sizes.includes(-1)) names.sort((a, b) => SIZES.indexOf(a.slice(1, -1)) - SIZES.indexOf(b.slice(1, -1)));
    return names.map(code).join(', ');
  }
  if (/^\{ \w+\??:/.test(type))
    return code(`{ ${[...type.matchAll(/(?:^\{ |; )(\w+)\??:/g)].map(([, name]) => name).join(', ')} }`);
  if (type.includes('=>')) {
    if (type.length <= 60) return code(type);
    const [, takes, gives] = /^\((.*)\) => (\w+)$/s.exec(type) ?? [];
    return gives
      ? code(`(${[...takes.matchAll(/(?:^|, )(\w+)\??: /g)].map(([, name]) => name).join(', ')}) => ${gives}`)
      : 'a function';
  }
  const record = /^Partial<Record<([^,]+), string>>$/.exec(type);
  if (record) return code(`{ ${record[1].replaceAll("'", '').split(' | ').join(', ')} }`);
  return type.length > 60 ? 'see the example' : code(type);
}

/** What a prop does, and its default. */
function wordsOf(part, prop) {
  const [component, name] = part.split('.');
  const own = words.props[`${part}.${prop.name}`] ?? (name && words.props[`${name}.${prop.name}`]);
  // A comment that is only a default says too little.
  const found = own ?? ((!/^Default/.test(prop.about) && prop.about) || words.props[prop.name]);
  if (!found) missing.push(`${component}: no words for ${part}.${prop.name}`);
  if (Array.isArray(found)) return found;
  // "… Default: 3." and "… Default `'top'`." at the end of a comment.
  const [, about, value] = /^(.+?)\s+Default:? (\S+)\.$/s.exec(found ?? '') ?? [];
  if (!value || /[.!?] /.test(value)) return [found ?? '', prop.default ?? ''];
  return [about, value === 'yes' || value === 'on' ? 'true' : value.replace(/^`|`$/g, '')];
}
const asDefault = (value) => (value && /^(?:true|false|null|\[\]|-?[\d.]+|'.*'|"")$/.test(value) ? code(value) : value);

const propsTable = (part, props) =>
  table(
    ['Prop', 'Takes', 'Default', 'What it does'],
    props.map((prop) => {
      const [about, value] = wordsOf(part, prop);
      return [code(prop.name), kind(prop.type), prop.isOptional ? asDefault(value) : 'needed', about];
    }),
  );

function keysOf(name) {
  const own = words.ownKeys[name];
  if (own) return table(['Key', 'Does'], own);
  const file = at(`../../primitives/docs/${words.keys[name] ?? name}.md`);
  if (!existsSync(file)) return '';
  const [, part = ''] = /\n## (?:Keys|Keyboard)\n([\s\S]*?)(?=\n## |$)/.exec(readFileSync(file, 'utf8')) ?? [];
  const lines = part.split('\n').filter((line) => /^\||^Left and Right swap/.test(line));
  if (!lines.length) return '';
  const last = lines.at(-1).startsWith('|') ? '' : `\n\n${lines.pop()}`;
  // Where it is another component, its parts have other names.
  const title = name.replace(/(^|-)(\w)/g, (_, __, letter) => letter.toUpperCase());
  return lines.join('\n').replaceAll('`Dialog.', `\`${title}.`) + last;
}

function lookOf(name) {
  const { values, states } = readLook(name);
  const rows = (names, all, write) =>
    names.flatMap((each) => {
      if (!all[each]) missing.push(`${name}: no words for ${each}`);
      return all[each] ? [write(each, all[each])] : [];
    });
  const parts = [];
  const theme = rows(values, words.values, (value, about) => [code(value), about]);
  if (theme.length)
    parts.push(
      `### Values to change\n\nIts look comes from these. Set one in [your theme](theming.md#change-a-value) for all components, or on this one with a class such as ${code(`[${values.find((value) => value.startsWith('--radius')) ?? values[0]}:${values.some((value) => value.startsWith('--radius')) ? '0px' : 'teal'}]`)}.\n\n${table(['Value', 'What it is here'], theme)}`,
    );
  const variants = rows(states, words.states, (state, about) => [code(`${state}:`), about]);
  if (variants.length)
    parts.push(
      `### States\n\nPut one of these before a class, and the class counts only then.\n\n${table(['Before a class', 'Counts while'], variants)}`,
    );
  parts.push(
    `### Your own copy\n\nWhen classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](${SOURCE}/${name}/index.tsx).\n\n\`\`\`sh\nnpx bsui add ${name}\n\`\`\``,
  );
  return parts.join('\n\n');
}

function write({ name, parts }) {
  const sections = [];
  const many = parts.length > 1;
  if (many)
    sections.push(
      `## Parts\n\n${table(
        ['Part', 'What it is'],
        parts.map((part) => {
          const about = words.parts[part.name] ?? words.parts[part.name.split('.')[1]] ?? part.about;
          if (!about) missing.push(`${name}: no words for ${part.name}`);
          return [code(part.name), about];
        }),
      )}`,
    );
  const withProps = parts
    .map((part) => ({
      ...part,
      props: part.props.filter(
        (prop) => !COMMON.has(prop.name) && !(prop.name === 'children' && !words.props[`${part.name}.children`]),
      ),
    }))
    .filter(({ props }) => props.length);
  // Menus have the same rows several times.
  const tables = withProps.map((part) => (many ? `### ${part.name}\n\n` : '') + propsTable(part.name, part.props));
  const takes = many
    ? 'Every part also takes `class`, and what the element it draws takes, such as `id` and `onClick`.'
    : 'It also takes `class`, and what the element it draws takes, such as `id` and `onClick`.';
  sections.push(`## Props\n\n${tables.length ? `${tables.join('\n\n')}\n\n` : ''}${takes}`);
  const keys = keysOf(name);
  if (keys) sections.push(`## Keys\n\n${keys}`);
  sections.push(`## Change its look\n\n${lookOf(name)}`);
  return sections.join('\n\n');
}

const isCheck = process.argv.includes('--check');
const old = [];
for (const facts of readFacts()) {
  const file = at(`../docs/${facts.name}.md`);
  const text = readFileSync(file, 'utf8');
  const [own] = text.split(MARK);
  const next = `${own.trimEnd()}\n\n${MARK}\n\n${write(facts)}\n`;
  if (next === text) continue;
  if (isCheck) old.push(facts.name);
  else writeFileSync(file, next);
}
if (missing.length) console.error(missing.join('\n'));
if (old.length) console.error(`Run \`npm run guides\`. Not up to date: ${old.join(', ')}`);
if (missing.length || old.length) process.exitCode = 1;
