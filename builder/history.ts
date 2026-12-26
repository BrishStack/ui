import { signal } from '@brishstack/js';

const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);

/** A value with undo and redo. All that one press of a key or a button does to one thing is one step. */
export function createHistory<T>(first: T, before: T[] = []) {
  const [now, setNow] = signal(first);
  const [past, setPast] = signal(before);
  const [future, setFuture] = signal<T[]>([]);
  /** What the present press has changed so far. Between two presses there is none. */
  let press: { of?: string } | undefined;

  const release = () => {
    // Moved, and put back where it was.
    if (press?.of && same(now(), past().at(-1))) setPast(past().slice(0, -1));
    press = undefined;
  };
  return {
    now,
    canUndo: () => past().length > 0,
    canRedo: () => future().length > 0,
    press() {
      release();
      press = {};
    },
    release,
    /** `of` names what changes. Without it, the change is a step of its own. */
    change(next: T, of?: string) {
      if (same(next, now())) return;
      const goesOn = of !== undefined && press?.of === of;
      if (!goesOn) setPast([...past(), now()]);
      if (press) press = of === undefined ? {} : { of };
      setFuture([]);
      setNow(() => next);
    },
    undo(): boolean {
      const last = past().at(-1);
      if (last === undefined) return false;
      setFuture([now(), ...future()]);
      setPast(past().slice(0, -1));
      setNow(() => last);
      if (press) press = {};
      return true;
    },
    redo(): boolean {
      const [next, ...rest] = future();
      if (next === undefined) return false;
      setPast([...past(), now()]);
      setFuture(rest);
      setNow(() => next);
      if (press) press = {};
      return true;
    },
  };
}
