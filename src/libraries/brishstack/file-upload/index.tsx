import { bx } from '@brishstack/css/merge';
import { CloseIcon, CloudUploadIcon, FileIcon } from '@brishstack/icons/jsx';
import { createUniqueId, type Renderable, Show, signal, splitProps } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { buttonClass } from '../button/index.js';
import { IconButton } from '../icon-button/index.js';
import { Progress } from '../progress/index.js';
import * as look from '../../../components/file-upload/look.js';

export type RejectedFile = { file: File; reason: 'type' | 'size' };

export type FileUploadProps = Omit<PartProps<'input'>, 'type' | 'value' | 'children' | 'as' | 'render'> & {
  /** What to drop here: `Drop photos here`. */
  label?: Renderable;
  /** What is allowed: `Up to 10 MB each`. */
  hint?: Renderable;
  /** The words on the button. Default: `Choose files`. */
  button?: Renderable;
  /** The largest file, in bytes. */
  maxSize?: number | undefined;
  /** Runs with the files that were just chosen or dropped, and with those that `accept` or `maxSize` rule out. */
  onFiles?: ((files: File[], rejected: RejectedFile[]) => void) | undefined;
};

/** Whether `accept` allows the file. The browser asks this in its own window, but not for a dropped file. */
function allowed(file: File, accept: string | undefined): boolean {
  const kinds = (accept ?? '')
    .toLowerCase()
    .split(',')
    .map((kind) => kind.trim())
    .filter(Boolean);
  const type = file.type.toLowerCase();
  return (
    !kinds.length ||
    kinds.some((kind) => {
      if (kind.startsWith('.')) return file.name.toLowerCase().endsWith(kind);
      return kind.endsWith('/*') ? type.startsWith(kind.slice(0, -1)) : type === kind;
    })
  );
}

/**
 * A place to drop files on, or to press. A real file input lies over it, so clicking, dropping, the
 * keyboard and forms work as the browser has them. `class` is for the place; other props go to the input.
 */
function Root(props: FileUploadProps): Renderable {
  const id = createUniqueId();
  const [over, setOver] = signal(false);
  const [own, rest] = splitProps(props, [
    'label',
    'hint',
    'button',
    'maxSize',
    'onFiles',
    'onChange',
    'class',
    'aria-describedby',
  ]);
  const onChange = (event: Event) => {
    (own.onChange as ((event: Event) => void) | undefined)?.(event);
    const input = event.currentTarget as HTMLInputElement;
    const rejected: RejectedFile[] = [];
    const files = [...(input.files ?? [])].filter((file) => {
      const reason = !allowed(file, props.accept as string | undefined)
        ? 'type'
        : own.maxSize !== undefined && file.size > own.maxSize
          ? 'size'
          : undefined;
      if (reason) rejected.push({ file, reason });
      return !reason;
    });
    if (props.name === undefined) {
      // The app has them now. Empty, the input also reports the same file when it is chosen again.
      input.value = '';
    } else if (rejected.length) {
      // The form sends what is in the input.
      const kept = new DataTransfer();
      for (const file of files) kept.items.add(file);
      input.files = kept.files;
    }
    if (files.length || rejected.length) own.onFiles?.(files, rejected);
  };
  return (
    <div data-over={over() ? '' : undefined} class={bx(look.root, own.class)}>
      <CloudUploadIcon class={look.icon} />
      <div class={look.words}>
        <Show when={own.label}>
          <span id={`${id}-label`} class={look.title}>
            {own.label}
          </span>
        </Show>
        <Show when={own.hint}>
          <span id={`${id}-hint`} class={look.hint}>
            {own.hint}
          </span>
        </Show>
      </div>
      <span aria-hidden="true" class={buttonClass({ size: 'sm' })}>
        {own.button ?? 'Choose files'}
      </span>
      <input
        aria-labelledby={own.label && !props.id ? `${id}-label` : undefined}
        {...rest}
        type="file"
        // Without a name the input is emptied each time, so the browser would never let the form go.
        required={props.name !== undefined && Boolean(props.required)}
        aria-describedby={[own['aria-describedby'], own.hint && `${id}-hint`].filter(Boolean).join(' ') || undefined}
        onChange={onChange}
        onDragEnter={() => setOver(true)}
        onDragLeave={() => setOver(false)}
        onDrop={() => setOver(false)}
        class={look.input}
      />
    </div>
  );
}

export type FileUploadItemProps = Omit<PartProps<'li'>, 'children'> & {
  name: string;
  /** Its size or another short note. */
  note?: Renderable;
  /** From 0 to 100, while it is on its way. */
  progress?: number | undefined;
  /** What went wrong. */
  error?: Renderable;
  onRemove?: (() => void) | undefined;
  labels?: { remove?: ((name: string) => string) | undefined } | undefined;
};

/** One file, for a list under the place. */
function Item(props: FileUploadItemProps): Renderable {
  const [own, rest] = splitProps(props, ['name', 'note', 'progress', 'error', 'onRemove', 'labels', 'class']);
  return (
    <li {...rest} class={bx(look.item, own.class)}>
      <FileIcon class={look.itemIcon} />
      <span class={look.itemWords}>
        <span class={look.itemName}>{own.name}</span>
        <Show when={own.error}>
          <span class={look.itemError}>{own.error}</span>
        </Show>
      </span>
      <Show when={own.progress !== undefined}>
        <Progress aria-label={own.name} value={own.progress} class={look.itemProgress} />
      </Show>
      <Show when={own.note}>
        <span class={look.itemSize}>{own.note}</span>
      </Show>
      <Show when={Boolean(own.onRemove)}>
        <IconButton
          label={own.labels?.remove?.(own.name) ?? `Remove ${own.name}`}
          size="sm"
          variant="ghost"
          class={look.itemButton}
          onClick={() => own.onRemove?.()}
        >
          <CloseIcon />
        </IconButton>
      </Show>
    </li>
  );
}

/** Files from someone's device. It does not send them anywhere: `onFiles` hands them to you. */
export const FileUpload = { Root, Item };
