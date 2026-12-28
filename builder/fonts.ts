import { googleFonts, idOf } from './google-fonts.js';
import { say } from './words.js';

export interface Font {
  name: string;
  /** The CSS font list. Empty is the font of the device. */
  list: string;
  kind: string;
  /** What its name is drawn in. */
  face: string;
}
const device: [name: string, list: string][] = [
  ['Humanist', "Seravek, 'Gill Sans Nova', Ubuntu, Calibri, sans-serif"],
  ['Geometric', "Avenir, Montserrat, Corbel, 'URW Gothic', sans-serif"],
  ['Rounded', "ui-rounded, 'Arial Rounded MT Bold', Quicksand, sans-serif"],
  ['Book serif', "'Iowan Old Style', 'Palatino Linotype', Palatino, serif"],
  ['Sturdy serif', "Charter, 'Bitstream Charter', Cambria, serif"],
  ['Slab', "Rockwell, 'Rockwell Nova', 'Roboto Slab', serif"],
  ['Typewriter', "ui-monospace, 'Cascadia Code', Menlo, monospace"],
];
/** The most used Google fonts, whose files are beside the page, then lists of fonts that devices already have. */
export const fonts: Font[] = [
  { name: 'Device', list: '', kind: say.noDownload, face: '' },
  ...googleFonts.map(([name, list, kind]) => ({ name, list, kind, face: `'${name} name', sans-serif` })),
  ...device.map(([name, list]) => ({ name, list, kind: say.noDownload, face: list })),
];
export const isListed = (list: string) => fonts.some((font) => font.list === list);

const KEYWORD = /^(serif|sans-serif|monospace|cursive|fantasy|system-ui|ui-(serif|sans-serif|monospace|rounded))$/;
/** The font list for what a person typed: a name of the menu, any other name, or a whole list. */
export function fontFrom(typed: string): string | undefined {
  const text = typed.trim();
  const known = fonts.find(({ name }) => name.toLowerCase() === text.toLowerCase());
  if (known || !text) return known?.list ?? '';
  // What cannot be in a font list, or a quote that is not closed.
  if (/[;{}<>\\@()[\]]|\/\*/.test(text) || /["']/.test(text.replace(/'[^'"]*'|"[^'"]*"/g, ''))) return undefined;
  return KEYWORD.test(text) || /[,'"]/.test(text) ? text : `'${text}', sans-serif`;
}
export const fontName = (list: string) =>
  fonts.find((font) => font.list === list)?.name ?? /^'([^']+)', sans-serif$/.exec(list)?.[1] ?? list;

/** The tag that loads the chosen Google fonts in a project. Empty when there are none. */
export function fontLink(...lists: string[]): string {
  const chosen = googleFonts.filter(([, list]) => lists.includes(list));
  const families = chosen
    .map(([name, , , weights]) => `family=${name.replaceAll(' ', '+')}:wght@${weights}`)
    // Google asks for them by name.
    .sort();
  if (!families.length) return '';
  return `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?${families.join('&')}&display=swap">`;
}

/**
 * Loads the Google fonts among these lists, and forgets the others: a list of device fonts can name one, such as
 * Montserrat, and must look here as it does in a project that does not load it.
 */
export function loadFonts(...lists: string[]): void {
  const wanted = googleFonts.filter(([, list]) => lists.includes(list)).map(([name]) => `./fonts/${idOf(name)}.css`);
  const links = [...document.querySelectorAll('link[data-font]')];
  for (const link of links) if (!wanted.includes(link.getAttribute('href') ?? '')) link.remove();
  for (const href of wanted) {
    if (links.some((link) => link.getAttribute('href') === href)) continue;
    const link = Object.assign(document.createElement('link'), { rel: 'stylesheet', href });
    link.dataset.font = '';
    document.head.append(link);
  }
}
