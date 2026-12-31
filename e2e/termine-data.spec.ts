import { test, expect } from '@playwright/test';
import { content } from '../src/data/content';

// Checks the Termine data in src/data/content.ts: every event is complete,
// cleanly formatted, and its weekday matches its date. Also checks that every
// event actually renders on the page.

const WEEKDAYS = ['So.', 'Mo.', 'Di.', 'Mi.', 'Do.', 'Fr.', 'Sa.'];
const MONTHS = [
  'Januar', 'Februar', 'März', 'April', 'Mai', 'Juni',
  'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember',
];

// Matches dates written like "Sa., 20. März"
const DATE_PATTERN = /^(So|Mo|Di|Mi|Do|Fr|Sa)\., (\d{2})\. ([A-Za-zä]+)$/;

type TermineEvent = (typeof content.termine.years)[number]['events'][number];
const TEXT_FIELDS = ['date', 'time', 'city', 'venue', 'address'] as const;

function label(year: number, event: TermineEvent) {
  return `${year} "${event.date}" (${event.venue})`;
}

test.describe('Termine data', () => {
  test('years are listed newest first with no duplicates', () => {
    const years = content.termine.years.map((y) => y.year);
    expect(years).toEqual([...years].sort((a, b) => b - a));
    expect(new Set(years).size).toBe(years.length);
  });

  for (const { year, events } of content.termine.years) {
    test.describe(`${year}`, () => {
      test('has at least one event', () => {
        expect(events.length).toBeGreaterThan(0);
      });

      test('every event has all fields filled in and cleanly formatted', () => {
        for (const event of events) {
          for (const field of TEXT_FIELDS) {
            const value = event[field];
            const where = `${label(year, event)} field "${field}"`;
            expect(value.trim(), `${where} is empty`).not.toBe('');
            expect(value, `${where} has leading/trailing spaces`).toBe(value.trim());
            expect(value, `${where} has a space before a comma`).not.toMatch(/ ,/);
            expect(value, `${where} has double spaces`).not.toMatch(/ {2}/);
          }
        }
      });

      test('every date is written like "Sa., 20. März"', () => {
        for (const event of events) {
          const match = event.date.match(DATE_PATTERN);
          expect(match, `${label(year, event)} has an unexpected date format`).not.toBeNull();
          expect(MONTHS, `${label(year, event)} has an unknown month`).toContain(match?.[3]);
        }
      });

      test('every weekday matches its date', () => {
        for (const event of events) {
          const match = event.date.match(DATE_PATTERN);
          if (!match) continue; // covered by the format test
          const day = Number(match[2]);
          const month = MONTHS.indexOf(match[3] ?? '');
          const date = new Date(year, month, day);

          expect(date.getDate(), `${label(year, event)} is not a real date`).toBe(day);
          expect(
            `${match[1]}.`,
            `${label(year, event)}: ${day}. ${match[3]} ${year} is a ${WEEKDAYS[date.getDay()]}`
          ).toBe(WEEKDAYS[date.getDay()]);
        }
      });

      test('events are in date order', () => {
        const times = events
          .map((e) => e.date.match(DATE_PATTERN))
          .filter((m): m is RegExpMatchArray => m !== null)
          .map((m) => new Date(year, MONTHS.indexOf(m[3] ?? ''), Number(m[2])).getTime());
        expect(times).toEqual([...times].sort((a, b) => a - b));
      });
    });
  }

  test('every event is shown on the page', async ({ page }) => {
    await page.goto('/#termine');

    for (const { year, events } of content.termine.years) {
      const details = page.locator('#termine details', {
        has: page.locator('summary', { hasText: `Termine ${year}` }),
      });

      if (!(await details.evaluate((el) => el.hasAttribute('open')))) {
        await details.locator('summary').click();
      }
      await expect(details).toHaveAttribute('open', '');
      await expect(details.locator('summary')).toContainText(`(${events.length} Events)`);

      for (const event of events) {
        // .first(): the same venue or address can appear more than once a year
        await expect(details.getByText(event.venue, { exact: true }).first()).toBeVisible();
        await expect(details.getByText(event.address, { exact: true }).first()).toBeVisible();
      }
    }
  });
});
