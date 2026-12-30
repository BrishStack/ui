import { bx } from '@brishstack/css/merge';
import { type Renderable, splitProps } from '@brishstack/js';
import {
  type CalendarDate,
  type CalendarRootProps,
  parseDate,
  Calendar as Primitive,
  toISODate,
  today,
} from '@brishstack/primitives/calendar';
import { Month, type MonthLabels } from '../internal/month.js';
import * as look from '../../../components/calendar/look.js';

export type CalendarProps = Omit<CalendarRootProps, 'children'> & { labels?: MonthLabels };

/** A month to choose a day from. To type the date too, use a DatePicker. */
export function Calendar(props: CalendarProps): Renderable {
  const [own, rest] = splitProps(props, ['labels', 'class']);
  return (
    <Primitive.Root {...rest} class={bx(look.root, own.class)}>
      <Month labels={own.labels} />
    </Primitive.Root>
  );
}
export { type CalendarDate, parseDate, toISODate, today };
