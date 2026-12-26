import { ChevronLeftIcon, ChevronRightIcon } from '@brishstack/icons/jsx';
import type { Renderable } from '@brishstack/js';
import { Calendar as Primitive } from '@brishstack/primitives/calendar';
import { buttonClass } from '../button/index.js';

export type MonthLabels = { previous?: string | undefined; next?: string | undefined } | undefined;

export const monthClass = 'grid w-full min-w-0 grid-cols-1 gap-2 text-sm text-ink';

const days = [
  'w-full table-fixed border-collapse text-center tabular-nums [&_td]:p-0 [&_td]:py-px [&_th]:h-7 [&_th]:truncate [&_th]:p-0 [&_th]:text-[0.8125rem] [&_th]:font-normal [&_th]:text-quiet',
  '[&_button]:h-8.5 [&_button]:w-full [&_button]:cursor-pointer [&_button]:rounded-control [&_button:not([data-selected]):hover]:bg-soft [&_button:focus-visible]:outline-2 [&_button:focus-visible]:-outline-offset-2 [&_button:focus-visible]:outline-ring',
  '[&_button[data-outside]]:text-quiet [&_button[data-today]]:font-bold [&_button[data-today]]:underline [&_button[data-today]]:underline-offset-4 [&_button[aria-disabled=true]]:cursor-not-allowed [&_button[aria-disabled=true]]:line-through [&_button[aria-disabled=true]]:opacity-40',
  '[&_button[data-selected]:not([data-range=middle])]:rounded-ee-corner [&_button[data-selected]:not([data-range=middle])]:bg-primary [&_button[data-selected]:not([data-range=middle])]:font-semibold [&_button[data-selected]:not([data-range=middle])]:text-on-primary [&_button[data-selected]:not([data-range=middle]):focus-visible]:outline-offset-1',
  // A range is one bar: round at its two ends, straight in between. A day runs 1px into the next: side by
  // side, browsers leave a hairline.
  '[&_button:is([data-range=start],[data-range=middle])]:-me-px [&_button:is([data-range=start],[data-range=middle])]:w-[calc(100%+1px)] [&_button[data-range=middle]]:rounded-none [&_button[data-range=middle]]:bg-soft [&_button[data-range=start]]:rounded-e-none [&_button[data-range=end]]:rounded-s-none',
  // With large text on a small screen: as large as two digits have room for.
  '[&_button]:text-[length:min(1em,10cqi)]',
  // Narrow, the names of the days are smaller: long ones, as in Arabic, would touch.
  '@max-[16.25rem]:[&_th]:text-xs',
  // Bangla has one name wider than its column, between two short ones: it may stick out, as much on both sides, while they fit.
  '@min-[13rem]:[&_th[abbr=বৃহস্পতিবার]]:overflow-visible @min-[13rem]:[&_th[abbr=বৃহস্পতিবার]]:before:-ms-1 @min-[13rem]:[&_th[abbr=বৃহস্পতিবার]]:after:-me-1',
].join(' ');

const arrow = buttonClass({ variant: 'ghost', size: 'sm', class: 'size-8 min-h-0 p-0 rtl:[&>svg]:-scale-x-100' });

/** The month with its arrows, inside the `Root` or the `Range` of a primitive calendar. */
export function Month(props: { labels?: MonthLabels }): Renderable {
  return (
    <>
      {/* With large text on a small screen, the month is above its arrows. */}
      <div class="@container">
        <div class="flex items-center justify-between gap-2 @max-[13rem]:flex-wrap">
          <Primitive.Previous aria-label={props.labels?.previous ?? 'Previous month'} class={arrow}>
            <ChevronLeftIcon />
          </Primitive.Previous>
          <Primitive.Heading class="font-semibold @max-[13rem]:order-first @max-[13rem]:w-full @max-[13rem]:text-center" />
          <Primitive.Next aria-label={props.labels?.next ?? 'Next month'} class={arrow}>
            <ChevronRightIcon />
          </Primitive.Next>
        </div>
      </div>
      <div class="@container">
        <Primitive.Grid class={days} />
      </div>
    </>
  );
}
