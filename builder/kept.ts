// What this browser keeps between two visits. It may refuse to, as in some private windows: then nothing is kept.
import { signal } from '@brishstack/js';

const PREFIX = 'theme-builder-';

export function read(name: string): string | null {
  try {
    return localStorage.getItem(PREFIX + name);
  } catch {
    return null;
  }
}

export function keep(name: string, value: string): void {
  try {
    localStorage.setItem(PREFIX + name, value);
  } catch {}
}

/** A choice out of `all`, as it was left the last time. Only what a person chooses is kept, not `otherwise`. */
export function keptSignal<T extends string>(name: string, all: readonly T[], otherwise: T) {
  const [now, setNow] = signal(all.find((one) => one === read(name)) ?? otherwise);
  const choose = (next: T) => {
    setNow(() => next);
    keep(name, next);
  };
  return [now, choose] as const;
}
