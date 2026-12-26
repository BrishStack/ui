const REST = 400;
/** Safari allows 100 writes in 30 seconds: 75 with a rest between them, and these. */
const QUICK = 20;

/**
 * When to write the address. At once, as a reload never waits: it takes the address as it was. Only while a key or a
 * button is held, and after many quick changes, there is a rest between two writes.
 */
export function createPace(write: () => void) {
  let timer: ReturnType<typeof setTimeout> | undefined;
  let last = Number.NEGATIVE_INFINITY;
  let quick: number[] = [];
  let held = false;
  const drop = () => {
    clearTimeout(timer);
    timer = undefined;
  };
  const go = () => {
    drop();
    last = performance.now();
    write();
  };
  const changed = () => {
    drop();
    const now = performance.now();
    const wait = last + REST - now;
    quick = quick.filter((time) => time > now - 30_000);
    if (wait <= 0) go();
    else if (!held && quick.length < QUICK) {
      quick.push(now);
      go();
    } else timer = setTimeout(go, wait);
  };
  return {
    changed,
    drop,
    /** Writes what waits. */
    now: () => void (timer && go()),
    hold(next: boolean) {
      held = next;
      if (!held && timer) changed();
    },
  };
}
