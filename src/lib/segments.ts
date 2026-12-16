import type {PrefixMatch} from './prefixes';

export type Segment = {
  kind: 'country' | 'area' | 'carrier' | 'line';
  digits: string;
  text: string;
};

const takeDigits = (formatted: string, from: number, to: number): string => {
  let seen = 0;
  let text = '';
  for (const char of formatted) {
    const isDigit = char >= '0' && char <= '9';
    if (seen >= from && (seen < to || !isDigit)) {
      text += char;
    }
    if (isDigit) {
      seen += 1;
    }
    if (seen >= to) {
      break;
    }
  }
  return text.replace(/^\D+/, '');
};

const endOfGroup = (formatted: string, from: number, at: number): number => {
  let end = -from;
  for (const group of formatted.match(/\d+/g) ?? []) {
    end += group.length;
    if (end >= at) {
      return end;
    }
  }
  return at;
};

export const splitNumber = (
  callingCode: string,
  digits: string,
  formatted: string,
  area: PrefixMatch | undefined,
  carrier: PrefixMatch | undefined,
): Segment[] => {
  const segments: Segment[] = [
    {kind: 'country', digits: callingCode, text: `+${callingCode}`},
  ];
  const start = callingCode.length;
  const match = area ?? carrier;
  const matched = match
    ? digits.indexOf(match.prefix) + match.prefix.length
    : 0;
  const grouped = matched && endOfGroup(formatted, start, matched);
  const known = grouped < digits.length ? grouped : matched;
  const end = callingCode === '1' ? Math.min(matched, 3) : known;
  if (end) {
    segments.push({
      kind: area ? 'area' : 'carrier',
      digits: digits.slice(0, end),
      text: takeDigits(formatted, start, start + end),
    });
  }
  if (digits.length > end) {
    segments.push({
      kind: 'line',
      digits: digits.slice(end),
      text: takeDigits(formatted, start + end, start + digits.length),
    });
  }
  return segments;
};
