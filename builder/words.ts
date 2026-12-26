// Every word of the page itself. Those of the shop in the preview are in shop-words.ts.
import type { Group } from './component-list.js';
import type { Key, Problem, Status } from './look.js';
import type { Amounts } from './measures.js';

const status: Record<Status, string> = { danger: 'Danger', success: 'Success', warning: 'Warning', info: 'Info' };
/** Where the preview shows the text of a status. */
const seenAt: Record<Status, string> = {
  danger: 'Late',
  success: 'Ready',
  warning: 'Waiting for parts',
  info: 'In the workshop',
};
const statusIn = (role: string) => (Object.keys(status) as Status[]).find((name) => role.includes(name));

export const say = {
  title: 'Theme builder',
  skip: 'Skip to the preview',
  changes: 'Changes',
  undo: 'Undo',
  redo: 'Redo',
  shuffle: 'Shuffle',
  reset: 'Reset',
  undone: 'Undone',
  redone: 'Done again',
  shuffled: 'Shuffled',
  wasReset: 'Back to black and white',

  choices: 'Your choices',
  whatToChange: 'What to change',
  choice: {
    color: 'Colour',
    grey: 'Grey',
    status: 'Status',
    font: 'Text',
    headingFont: 'Headings',
    radius: 'Roundness',
    corner: 'Corner',
    size: 'Size',
  } satisfies Record<Key, string>,
  mainColor: 'Main colour',
  keep: (name: string) => `Keep ${name.toLowerCase()} when shuffling`,
  colors: 'colours',
  any: 'Any',
  anyColor: 'Any colour',
  moved: 'If text on it would be hard to read, we move it to the nearest shade that works.',
  status,
  statusColor: (name: Status) => `${status[name]} colour`,

  font: 'font',
  textFont: 'Text font',
  headingFont: 'Heading font',
  noDownload: 'No download',
  typeName: 'Type a name',
  byName: (label: string) => `${label}, by name`,
  fontPlaceholder: 'Font name',
  backToList: 'Back to the list',
  badFont: {
    title: 'This is not a font name',
    description: 'Type a name, such as Open Sans, or a list of names with commas between them.',
  },

  measure: {
    radius: 'Roundness',
    corner: 'Corner',
    size: 'Size of buttons and fields',
    panelRadius: 'Cards, dialogs and menus',
    rowRadius: 'Rows in a menu or list',
    smallSize: 'Small buttons',
    largeSize: 'Large buttons',
  } satisfies Record<Amounts, string>,
  inUnit: (name: string, unit: string) => `${name}, in ${unit}`,
  round: 'round',
  ownStep: 'Own',
  steps: 'Steps',
  stepsAndParts: (name: string, step = 'own') => `${name}: ${step}. Steps and parts`,
  follows: 'Follows',
  followAgain: 'Follow again',
  followPart: (name: string) => `${name}: follow again`,
  unit: 'Measure in',
  units: {
    rem: 'Grows when a person sets a larger text size.',
    px: 'Always stays the same.',
    em: 'Grows with the text of the part itself too.',
  },
  measuredIn: (unit: 'rem' | 'px' | 'em') => `Measured in ${unit}. ${say.units[unit]}`,

  readable: 'Everything is easy to read, in light and dark.',
  movedNote: (roles: string[]) => {
    const names = new Set(roles.map((role) => (statusIn(role) ?? 'main') as string));
    return `Moved a little, to be easy to read: ${[...names].join(', ')} colour${names.size > 1 ? 's' : ''}.`;
  },
  problem: ({ mode, role, fix }: Problem) => {
    if (!fix) return `The colour “${role}” in ${mode} could not be checked.`;
    const name = statusIn(role);
    if (!name || role.endsWith('-soft')) return `The colour “${role}” is hard to see in ${mode}.`;
    if (role.startsWith('on-')) return `Text on a ${name} button is hard to read in ${mode}.`;
    return `“${seenAt[name]}” is too ${mode === 'light' ? 'pale' : 'dark'} to read easily in ${mode}.`;
  },
  contrast: ({ ratio, needs }: Problem) => (ratio === undefined ? '' : `Contrast ${ratio}, needs ${needs}.`),
  more: (others: number) => (others > 0 ? ` ${others} more like it.` : ''),
  fix: 'Fix',
  allFixed: 'Fixed. Everything is easy to read.',
  notAllFixed: 'Some colours could not be fixed: no other shade is easy to read there.',

  preview: 'Preview',
  previewFrame: 'Preview of your theme',
  view: 'What the preview shows',
  views: { screens: 'Screens', states: 'States', components: 'Components' },
  width: 'Width of the preview',
  wide: 'Wide',
  phone: 'Phone',
  language: 'Language of the preview',
  lightOrDark: 'Light or dark',
  light: 'Light',
  dark: 'Dark',

  loading: (view: 'states' | 'components') => `Loading the ${view}`,
  notLoaded: (view: 'states' | 'components') =>
    `The ${view} could not be loaded. Check your connection, and load this page again. Your theme stays.`,

  part: 'Part',
  states: {
    normal: 'Normal',
    hover: 'Hover',
    focus: 'Keyboard focus',
    disabled: 'Disabled',
    wrong: 'Error',
    busy: 'Loading',
    chosen: 'Chosen',
  },
  statesHelp:
    'The parts under Normal are real: point at them, or go to them with the keyboard. The others are pictures.',
  picture: 'Picture',
  noState: 'None',

  findComponent: 'Find a component',
  found: (count: number) =>
    count ? `${count} ${count === 1 ? 'component' : 'components'}` : 'No component has that name.',
  groups: 'Groups',
  group: {
    forms: 'Basics and forms',
    panels: 'Panels, menus and choosing',
    display: 'Navigation and display',
    advanced: 'Advanced fields and long lists',
  } satisfies Record<Group, string>,
  guide: 'Guide',
  guideTo: (name: string) => `to ${name}`,

  use: 'Use this theme',
  copy: 'Copy',
  copied: 'Copied',
  copyWhat: (what: string) => `Copy ${what.toLowerCase()}`,
  copiedWhat: (what: string) => `${what} copied`,
  notCopied: 'The browser did not allow copying. Select the text and copy it yourself.',
  command: 'Command',
  commandTitle: 'Put it in your project',
  commandFirst: 'The first time, with no theme of ours there yet:',
  css: 'CSS',
  cssTitle: 'Or save the CSS yourself',
  cssRegion: 'The CSS of this theme',
  fontLink: 'Font link',
  fontLinkTitle: 'Load its fonts',
  fontLinkHelp: 'Put this in the head of your page. The fonts are free, and come from Google.',
  link: 'Link',
  linkTitle: 'Share it, or keep it for later',
  linkField: 'Link to this theme',
  linkHelp: 'The whole theme is in the link. Nothing is sent to us.',

  wrong: {
    code: {
      title: 'This link has no theme in it',
      description: 'Its code is wrong, or a part is missing. Copy the whole link again. Nothing was changed.',
    },
    version: {
      title: 'This link needs a newer theme builder',
      description: 'Load this page again to get the newest one. Nothing was changed.',
    },
  },
};
