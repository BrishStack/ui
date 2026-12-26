/** What a part has in `data-look` to be drawn in a state. The focus of the keyboard is both. */
export const looks = { hover: 'hover', focus: 'focus focus-visible' };

// Not the colon of a class name, `.hover\:bg-soft`, and not `:focus-within`.
const STATE = /(?<!\\):(hover|focus-visible|focus)(?![\w-])/g;

/**
 * Lets the rules of the page itself, those with `:hover` and `:focus`, also draw a part that has the state in
 * `data-look`. So a drawn state is always what a real one looks like. `:is` counts as much as what it replaces.
 */
export const alsoDrawn = (selector: string) => selector.replace(STATE, ':is(:$1, [data-look~="$1"])');

/** For a rule that only a device with a mouse has: its drawn half, for every device. */
const onlyDrawn = (css: string) => css.replace(STATE, '[data-look~="$1"]');

export function drawStates(root: Document): void {
  const walk = (parent: CSSStyleSheet | CSSGroupingRule | CSSStyleRule) => {
    for (let at = parent.cssRules.length - 1; at >= 0; at--) {
      const rule = parent.cssRules[at] as CSSRule;
      if (rule instanceof CSSMediaRule && /^\(hover:\s*hover\)$/.test(rule.conditionText)) {
        // Right after the real one, so that it wins and loses against the same rules.
        parent.insertRule(`@media all ${onlyDrawn(rule.cssText.slice(rule.cssText.indexOf('{')))}`, at + 1);
      } else if (rule instanceof CSSStyleRule) {
        const drawn = alsoDrawn(rule.selectorText);
        if (drawn !== rule.selectorText) rule.selectorText = drawn;
        walk(rule);
      } else if ('cssRules' in rule) walk(rule as CSSGroupingRule);
    }
  };
  for (const sheet of root.styleSheets) walk(sheet);
}
