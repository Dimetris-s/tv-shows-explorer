const LOCALE = 'ru';

export const clockFormat = new Intl.DateTimeFormat(LOCALE, {
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
});

export const shortClockFormat = new Intl.DateTimeFormat(LOCALE, {
  hour: '2-digit',
  minute: '2-digit',
});

export const dayMonthFormat = new Intl.DateTimeFormat(LOCALE, { day: 'numeric', month: 'short' });

export const relativeFormat = new Intl.RelativeTimeFormat(LOCALE, {
  numeric: 'auto',
  style: 'short',
});
