// The 84 components, by the names of their folders in `src`, in the groups of the design.
export const groups = {
  forms: [
    ...['button', 'icon-button', 'button-group', 'badge', 'card', 'alert', 'input', 'textarea', 'input-group'],
    ...['native-select', 'label', 'field', 'checkbox', 'radio-group', 'switch', 'slider', 'toggle', 'toggle-group'],
    ...['segmented-control', 'separator', 'kbd', 'spinner', 'skeleton', 'heading', 'text', 'link', 'form'],
    ...['form-field', 'search-input', 'password-input'],
  ],
  panels: [
    ...['dialog', 'alert-dialog', 'confirm-dialog', 'popover', 'tooltip', 'hover-card', 'toast', 'sheet', 'drawer'],
    ...['dropdown-menu', 'split-button', 'context-menu', 'menubar', 'select', 'listbox', 'combobox', 'multi-select'],
  ],
  display: [
    ...['tabs', 'accordion', 'collapsible', 'progress', 'avatar', 'avatar-group', 'aspect-ratio', 'scroll-area'],
    ...['splitter', 'navigation-menu', 'pagination', 'toolbar', 'tree-view', 'breadcrumb', 'sidebar', 'stepper'],
    ...['table', 'list', 'description-list', 'timeline', 'stat', 'empty-state'],
  ],
  advanced: [
    ...['number-input', 'pin-input', 'tags-input', 'file-upload', 'calendar', 'date-field', 'time-field'],
    ...['date-picker', 'date-time-picker', 'date-range-picker', 'color-picker', 'command', 'command-dialog'],
    ...['virtual-list', 'carousel'],
  ],
};
export type Group = keyof typeof groups;

/** Where the guides are. To be changed once the documentation has an address. */
const GUIDES = 'https://github.com/BrishStack/ui/blob/main/docs';
export const guideOf = (component: string) => `${GUIDES}/${component}.md`;

/** `date-picker` is `DatePicker` in code. */
export const nameOf = (component: string) =>
  component.replace(/(?:^|-)([a-z])/g, (_, letter: string) => letter.toUpperCase());

const plain = (text: string) => text.toLowerCase().replace(/[\s-]/g, '');
/** Whether a component has this in its name. "date picker" and "DatePicker" are the same. */
export const fits = (component: string, query: string) => plain(component).includes(plain(query));
