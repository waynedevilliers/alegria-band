import { content } from '@/data/content';

// Structured data (schema.org JSON-LD) for search engines: the band as a
// MusicGroup and every Termin as a MusicEvent, so Google can show the gigs
// directly in search results. Everything is derived from src/data/content.ts,
// so a date or address is still typed only once.

export const SITE_URL = 'https://alegria-band.de';

const MONTHS = [
  'Januar', 'Februar', 'März', 'April', 'Mai', 'Juni',
  'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember',
];

// "Sa., 20. März" -> { month: 2, day: 20 } (month counted from 0)
const DATE_PATTERN = /^(?:So|Mo|Di|Mi|Do|Fr|Sa)\., (\d{2})\. ([A-Za-zä]+)$/;

// UTC offset of Europe/Berlin on a given local date and time, e.g. "+02:00"
function berlinOffset(year: number, month: number, day: number, hour: number, minute: number): string {
  // Probe one hour before as UTC: close enough, gigs don't start at 2-3 a.m.
  const probe = new Date(Date.UTC(year, month, day, hour - 1, minute));
  const name = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Europe/Berlin',
    timeZoneName: 'longOffset',
  })
    .formatToParts(probe)
    .find((part) => part.type === 'timeZoneName')?.value;
  const offset = name?.replace('GMT', '') ?? '';
  return offset === '' ? '+00:00' : offset;
}

function pad(value: number): string {
  return String(value).padStart(2, '0');
}

function isoDateTime(year: number, month: number, day: number, hour: number, minute: number): string {
  // Normalise overflow (e.g. an end time after midnight) through Date
  const d = new Date(Date.UTC(year, month, day, hour, minute));
  const [y, m, dd, h, min] = [d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate(), d.getUTCHours(), d.getUTCMinutes()];
  return `${y}-${pad(m + 1)}-${pad(dd)}T${pad(h)}:${pad(min)}:00${berlinOffset(y, m, dd, h, min)}`;
}

/**
 * Start and end of a Termin as ISO 8601 with the Berlin offset.
 * "19:00 – 23:30 Uhr" gives both; "ab 19:00 Uhr" only a start; an end at or
 * before the start (e.g. "19:00 – 00:00 Uhr") falls on the next day.
 * Returns null when the date cannot be read.
 */
export function eventDates(
  year: number,
  date: string,
  time: string
): { startDate: string; endDate?: string } | null {
  const match = date.match(DATE_PATTERN);
  if (!match) return null;
  const day = Number(match[1]);
  const month = MONTHS.indexOf(match[2] ?? '');
  if (month < 0) return null;

  const times = [...time.matchAll(/(\d{1,2}):(\d{2})/g)].map((m) => ({
    hour: Number(m[1]),
    minute: Number(m[2]),
  }));
  const start = times[0];
  if (!start) {
    return { startDate: `${year}-${pad(month + 1)}-${pad(day)}` };
  }
  const startDate = isoDateTime(year, month, day, start.hour, start.minute);
  const end = times[1];
  if (!end) return { startDate };

  const endsNextDay = end.hour * 60 + end.minute <= start.hour * 60 + start.minute;
  return {
    startDate,
    endDate: isoDateTime(year, month, day + (endsNextDay ? 1 : 0), end.hour, end.minute),
  };
}

/**
 * "Aussiedlerhof 3, 97348 Rödelsee" -> PostalAddress. A five-digit postcode
 * anywhere in the text gives postcode and town (the town runs to the next
 * comma); the text before and after it is the street.
 */
export function postalAddress(address: string) {
  const match = address.match(/(?:^|[\s,])(\d{5})\s+([^,]+)/);
  const postalCode = match?.[1];
  const addressLocality = match?.[2]?.trim();
  const street = match
    ? [address.slice(0, match.index), address.slice((match.index ?? 0) + match[0].length)]
        .join(',')
        .split(',')
        .map((part) => part.trim())
        .filter(Boolean)
        .join(', ')
    : address.trim();
  return {
    '@type': 'PostalAddress',
    ...(street && { streetAddress: street }),
    ...(postalCode && { postalCode }),
    ...(addressLocality && { addressLocality }),
    addressCountry: 'DE',
  };
}

// "0171 / 31 75 72 5" -> "+491713175725"
function internationalPhone(phone: string): string {
  return '+49' + phone.replace(/\D/g, '').replace(/^0/, '');
}

const BAND_ID = `${SITE_URL}/#band`;
const IMAGE = `${SITE_URL}/images/hero/hero_image.jpeg`;

export function structuredData() {
  const band = {
    '@type': 'MusicGroup',
    '@id': BAND_ID,
    name: 'Alegría!',
    url: SITE_URL,
    image: IMAGE,
    description: content.bandvorstellung.bio.intro,
    genre: ['Latin', 'Gipsy', 'Pop'],
    email: content.contact.email,
    telephone: internationalPhone(content.contact.phone),
    location: {
      '@type': 'Place',
      name: 'Nordheim am Main',
      address: {
        '@type': 'PostalAddress',
        postalCode: '97334',
        addressLocality: 'Nordheim am Main',
        addressRegion: 'Bayern',
        addressCountry: 'DE',
      },
    },
    member: content.musiker.members.map((member) => ({
      '@type': 'OrganizationRole',
      member: { '@type': 'Person', name: member.name },
      roleName: member.role,
    })),
  };

  const events = content.termine.years.flatMap(({ year, events: list }) =>
    list.flatMap((event) => {
      const dates = eventDates(year, event.date, event.time);
      if (!dates) return [];
      const [title] = event.venue.split(',');
      return [
        {
          '@type': 'MusicEvent',
          name: `Alegría! live: ${title?.trim() ?? event.venue}`,
          ...dates,
          eventStatus: 'https://schema.org/EventScheduled',
          eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
          location: {
            '@type': 'Place',
            name: event.venue,
            address: postalAddress(event.address),
          },
          image: IMAGE,
          description: `Alegría! spielt live: ${event.venue}, ${event.city}.`,
          performer: { '@id': BAND_ID },
          url: `${SITE_URL}/#termine`,
        },
      ];
    })
  );

  return {
    '@context': 'https://schema.org',
    '@graph': [band, ...events],
  };
}

/** JSON for a <script type="application/ld+json">, safe to inline in HTML. */
export function structuredDataJson(): string {
  return JSON.stringify(structuredData()).replace(/</g, '\\u003c');
}
