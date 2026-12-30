import { ChevronLeftIcon, ChevronRightIcon } from '@brishstack/icons/jsx';
import type { Renderable } from '@brishstack/js';
import { Calendar as Primitive } from '@brishstack/primitives/calendar';
import * as look from '../../../internal/month-look.js';

export { monthClass } from '../../../internal/month-look.js';

export type MonthLabels = { previous?: string | undefined; next?: string | undefined } | undefined;

/** The month with its arrows, inside the `Root` or the `Range` of a primitive calendar. */
export function Month(props: { labels?: MonthLabels }): Renderable {
  return (
    <>
      {/* With large text on a small screen, the month is above its arrows. */}
      <div class={look.root}>
        <div class={look.head}>
          <Primitive.Previous aria-label={props.labels?.previous ?? 'Previous month'} class={look.arrow}>
            <ChevronLeftIcon />
          </Primitive.Previous>
          <Primitive.Heading class={look.heading} />
          <Primitive.Next aria-label={props.labels?.next ?? 'Next month'} class={look.arrow}>
            <ChevronRightIcon />
          </Primitive.Next>
        </div>
      </div>
      <div class={look.root}>
        <Primitive.Grid class={look.days} />
      </div>
    </>
  );
}
