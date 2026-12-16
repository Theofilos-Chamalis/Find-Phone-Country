export type LocalTime = {
  text: string;
  isNight: boolean;
};

const read = (zone: string, now: Date) => {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: zone,
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(now);
  const part = (type: string) =>
    parts.find(candidate => candidate.type === type)?.value ?? '';
  return {
    text: `${part('weekday')} ${part('hour')}:${part('minute')}`,
    hour: Number(part('hour')),
  };
};

export const localTime = (
  zones: string[],
  now: Date,
): LocalTime | undefined => {
  try {
    const times = zones.map(zone => read(zone, now));
    if (!times.length || times.some(time => time.text !== times[0].text)) {
      return undefined;
    }
    const { text, hour } = times[0];
    return { text, isNight: hour >= 22 || hour < 7 };
  } catch {
    return undefined;
  }
};
