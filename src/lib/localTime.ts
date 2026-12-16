import {dateLocale} from '../i18n';
import PhoneTools from '../native/NativePhoneTools';

export type LocalTime = {
  text: string;
  isNight: boolean;
};

const DAY = 86_400_000;

const clock = (): Intl.DateTimeFormatOptions => {
  const is24Hour = PhoneTools.uses24HourClock();
  return {
    hour: is24Hour ? '2-digit' : 'numeric',
    minute: '2-digit',
    hourCycle: is24Hour ? 'h23' : 'h12',
  };
};

const hourIn = (zone: string, now: Date): number =>
  Number(
    new Intl.DateTimeFormat('en-GB', {
      timeZone: zone,
      hour: '2-digit',
      hourCycle: 'h23',
    }).format(now),
  );

export const localTime = (
  zones: string[],
  now: Date,
): LocalTime | undefined => {
  try {
    const texts = zones.map(zone =>
      new Intl.DateTimeFormat(dateLocale, {
        timeZone: zone,
        weekday: 'short',
        ...clock(),
      }).format(now),
    );
    if (!texts.length || texts.some(text => text !== texts[0])) {
      return undefined;
    }
    const hour = hourIn(zones[0], now);
    return {text: texts[0], isNight: hour >= 22 || hour < 7};
  } catch {
    return undefined;
  }
};

export const whenSeen = (at: number, yesterday: string): string => {
  const today = new Date().setHours(0, 0, 0, 0);
  if (at >= today) {
    return new Intl.DateTimeFormat(dateLocale, clock()).format(at);
  }
  if (at >= today - DAY) {
    return yesterday;
  }
  return new Intl.DateTimeFormat(dateLocale, {
    day: 'numeric',
    month: 'short',
    year:
      new Date(at).getFullYear() === new Date().getFullYear()
        ? undefined
        : 'numeric',
  }).format(at);
};
