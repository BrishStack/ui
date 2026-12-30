import { onMount } from '@brishstack/js';

/**
 * For a field made of several inputs, which a `<label for>` does not reach: the label's words name the
 * group, and a press on the label goes to its first input. Returns the group's `ref`.
 */
export function createGroupName(): (el: HTMLElement) => void {
  let group: HTMLElement | undefined;
  onMount(() => {
    const el = group;
    const label = el?.id ? el.ownerDocument.querySelector<HTMLElement>(`label[for="${CSS.escape(el.id)}"]`) : undefined;
    if (!el || !label) return;
    if (!el.hasAttribute('aria-label') && !el.hasAttribute('aria-labelledby')) {
      label.id ||= `${el.id}-label`;
      el.setAttribute('aria-labelledby', label.id);
    }
    const enter = () => el.querySelector<HTMLElement>('input:not([type=hidden], [tabindex="-1"])')?.focus();
    label.addEventListener('click', enter);
    return () => label.removeEventListener('click', enter);
  });
  return (el) => {
    group = el;
  };
}
