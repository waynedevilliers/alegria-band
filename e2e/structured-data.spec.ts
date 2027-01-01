import { test, expect } from '@playwright/test';
import { content } from '../src/data/content';
import { eventDates, postalAddress } from '../src/lib/structured-data';

// Structured data (JSON-LD) that lets Google show the band and its Termine.

test.describe('Structured data: date conversion', () => {
  test('winter time start with an end time', () => {
    expect(eventDates(2027, 'Fr., 01. Januar', '17:00 – 20:30 Uhr')).toEqual({
      startDate: '2027-01-01T17:00:00+01:00',
      endDate: '2027-01-01T20:30:00+01:00',
    });
  });

  test('summer time, and "ab" gives only a start', () => {
    expect(eventDates(2027, 'Sa., 31. Juli', '19:00 – 23:30 Uhr')?.startDate).toBe(
      '2027-07-31T19:00:00+02:00'
    );
    expect(eventDates(2027, 'Sa., 20. März', 'ab 19:00 Uhr')).toEqual({
      startDate: '2027-03-20T19:00:00+01:00',
    });
  });

  test('an end at midnight falls on the next day', () => {
    expect(eventDates(2026, 'Sa., 05. September', '19:00 – 00:00 Uhr')).toEqual({
      startDate: '2026-09-05T19:00:00+02:00',
      endDate: '2026-09-06T00:00:00+02:00',
    });
  });

  test('an unreadable date gives null', () => {
    expect(eventDates(2027, '20.03.', '19:00')).toBeNull();
  });
});

test.describe('Structured data: addresses', () => {
  test('street, postcode and town', () => {
    expect(postalAddress('Aussiedlerhof 3, 97348 Rödelsee')).toEqual({
      '@type': 'PostalAddress',
      streetAddress: 'Aussiedlerhof 3',
      postalCode: '97348',
      addressLocality: 'Rödelsee',
      addressCountry: 'DE',
    });
  });

  test('postcode and town only, and the postcode first', () => {
    expect(postalAddress('97332 Volkach')).toEqual({
      '@type': 'PostalAddress',
      postalCode: '97332',
      addressLocality: 'Volkach',
      addressCountry: 'DE',
    });
    expect(postalAddress('97082 Würzburg, Frankfurter Str. 87, Bürgerbräugelände')).toMatchObject({
      streetAddress: 'Frankfurter Str. 87, Bürgerbräugelände',
      postalCode: '97082',
      addressLocality: 'Würzburg',
    });
  });
});

test('the home page has the band and every Termin as JSON-LD', async ({ page }) => {
  await page.goto('/');
  const json = await page.locator('script[type="application/ld+json"]').first().textContent();
  const data = JSON.parse(json ?? '{}') as { '@graph': Array<Record<string, unknown>> };

  const bands = data['@graph'].filter((item) => item['@type'] === 'MusicGroup');
  const events = data['@graph'].filter((item) => item['@type'] === 'MusicEvent');
  expect(bands).toHaveLength(1);
  expect(bands[0]).toMatchObject({ name: 'Alegría!', email: content.contact.email });

  const total = content.termine.years.reduce((sum, year) => sum + year.events.length, 0);
  expect(events).toHaveLength(total);
  for (const event of events) {
    expect(event.startDate, JSON.stringify(event)).toMatch(/^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2}:00[+-]\d{2}:\d{2})?$/);
    expect(event).toMatchObject({ performer: { '@id': 'https://alegria-band.de/#band' } });
  }
});
