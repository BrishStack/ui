import { bx } from '@brishstack/css/merge';
import { CloseIcon, CloudUploadIcon, FileIcon } from '@brishstack/icons/jsx';
import { createUniqueId, type Renderable, Show, signal, splitProps } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { buttonClass } from '../button/index.js';
import { IconButton } from '../icon-button/index.js';
import { Progress } from '../progress/index.js';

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
    <div
      data-over={over() ? '' : undefined}
      class={bx(
        'relative flex w-full min-w-0 flex-wrap items-center gap-3.5 rounded-panel border-[1.5px] border-dashed border-edge p-4.5 text-sm text-ink outline-offset-2 has-[input:disabled]:opacity-50 has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-ring has-[input:hover:enabled]:bg-soft has-[input[aria-invalid=true]]:border-danger data-over:border-solid data-over:border-primary data-over:bg-soft',
        own.class,
      )}
    >
      <CloudUploadIcon class="size-6.5 shrink-0" />
      <div class="grid min-w-0 flex-1 basis-40">
        <Show when={own.label}>
          <span id={`${id}-label`} class="font-semibold">
            {own.label}
          </span>
        </Show>
        <Show when={own.hint}>
          <span id={`${id}-hint`} class="text-[0.8125rem] text-quiet">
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
        class="absolute inset-0 size-full cursor-pointer text-[0] opacity-0 disabled:cursor-not-allowed"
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
    <li {...rest} class={bx('flex min-h-9 min-w-0 items-center gap-2.5 text-sm text-ink', own.class)}>
      <FileIcon class="size-4.5 shrink-0" />
      <span class="grid min-w-0 flex-1">
        <span class="truncate">{own.name}</span>
        <Show when={own.error}>
          <span class="text-[0.8125rem] text-danger-text">{own.error}</span>
        </Show>
      </span>
      <Show when={own.progress !== undefined}>
        <Progress aria-label={own.name} value={own.progress} class="w-2/5 shrink-0" />
      </Show>
      <Show when={own.note}>
        <span class="shrink-0 text-[0.8125rem] text-quiet tabular-nums">{own.note}</span>
      </Show>
      <Show when={Boolean(own.onRemove)}>
        <IconButton
          label={own.labels?.remove?.(own.name) ?? `Remove ${own.name}`}
          size="sm"
          variant="ghost"
          class="size-7 min-h-0 text-quiet"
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
