import {
  AsYouType,
  parsePhoneNumberFromString,
  validatePhoneNumberLength,
  type CountryCode,
  type NumberType,
} from 'libphonenumber-js/max';

import {codes} from '../data/codes';
import timezones from '../data/timezones.json';
import {getCountry, type Country} from './countries';
import {findPrefix, type PrefixMatch, type PrefixTable} from './prefixes';

export type Segment = {
  kind: 'country' | 'area' | 'carrier' | 'line';
  digits: string;
  text: string;
};

export type LookupStatus = 'incomplete' | 'too-long' | 'invalid' | 'valid';

export type Lookup = {
  status: LookupStatus;
  e164: string;
  international: string;
  national: string;
  callingCode: string;
  country?: Country;
  area?: string;
  carrier?: string;
  lineType?: string;
  timeZones: string[];
  segments: Segment[];
};

const LINE_TYPES: Record<NonNullable<NumberType>, string> = {
  MOBILE: 'Mobile',
  FIXED_LINE: 'Landline',
  FIXED_LINE_OR_MOBILE: 'Landline or mobile',
  PREMIUM_RATE: 'Premium rate',
  TOLL_FREE: 'Toll-free',
  SHARED_COST: 'Shared cost',
  VOIP: 'Internet phone',
  PERSONAL_NUMBER: 'Personal number',
  PAGER: 'Pager',
  UAN: 'Company number',
  VOICEMAIL: 'Voicemail',
};

const MOBILES_WITH_AREA = new Set(['52', '54', '55', '62', '86']);
const CARRIER_TYPES = new Set(['MOBILE', 'FIXED_LINE_OR_MOBILE', 'PAGER']);
const AREA_TYPES = new Set(['FIXED_LINE', 'FIXED_LINE_OR_MOBILE']);

export const cleanNumber = (text: string): string => {
  const trimmed = text
    .normalize('NFKC')
    .replace(/^\s*tel:/i, '')
    .trim();
  const digits = trimmed.replace(/\D/g, '');
  if (/^\(?\+/.test(trimmed)) {
    return `+${digits}`;
  }
  return digits.startsWith('00') ? `+${digits.slice(2)}` : digits;
};

export const formatTyped = (text: string, home: string | undefined): string => {
  const cleaned = cleanNumber(text);
  return cleaned.length > 3
    ? new AsYouType(home as CountryCode | undefined).input(cleaned)
    : cleaned;
};

const hasArea = (type: NumberType, callingCode: string): boolean =>
  type === 'MOBILE'
    ? MOBILES_WITH_AREA.has(callingCode)
    : type !== undefined && AREA_TYPES.has(type);

const findArea = (
  table: PrefixTable | undefined,
  type: NumberType,
  callingCode: string,
  digits: string,
  country: Country | undefined,
): PrefixMatch | undefined => {
  if (!hasArea(type, callingCode)) {
    return undefined;
  }
  const isArgentineMobile = callingCode === '54' && digits.startsWith('9');
  const match = findPrefix(table, isArgentineMobile ? digits.slice(1) : digits);
  return match?.name === country?.name ? undefined : match;
};

const findTimeZones = (
  type: NumberType,
  callingCode: string,
  digits: string,
): string[] => {
  const known =
    hasArea(type, callingCode) || (callingCode === '1' && type !== 'TOLL_FREE')
      ? callingCode + digits
      : callingCode;
  return findPrefix(timezones, known)?.name.split('&') ?? [];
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

const splitNumber = (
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
  const end = callingCode === '1' ? Math.min(matched, 3) : matched;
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

const readStatus = (
  text: string,
  home: CountryCode | undefined,
  valid: boolean,
): LookupStatus => {
  if (valid) {
    return 'valid';
  }
  switch (validatePhoneNumberLength(text, home)) {
    case 'TOO_LONG':
      return 'too-long';
    case 'TOO_SHORT':
    case 'NOT_A_NUMBER':
      return 'incomplete';
    default:
      return 'invalid';
  }
};

const read = (
  cleaned: string,
  home: CountryCode | undefined,
): Lookup | undefined => {
  const typed = new AsYouType(home);
  typed.input(cleaned);
  const callingCode =
    typed.getCallingCode() ??
    (cleaned.startsWith('+') ? undefined : getCountry(home)?.code);
  if (!callingCode || cleaned.length < 2) {
    return undefined;
  }

  const parsed = parsePhoneNumberFromString(cleaned, home);
  const valid = parsed?.isValid() ?? false;
  const digits =
    parsed?.nationalNumber ?? typed.getNumber()?.nationalNumber ?? '';
  const type = valid ? parsed?.getType() : undefined;
  const country = getCountry(
    parsed?.country ??
      typed.getCountry() ??
      (cleaned.startsWith('+') ? undefined : home),
  );
  const data = valid ? codes[callingCode]?.() : undefined;
  const area = findArea(data?.areas, type, callingCode, digits, country);
  const carrier =
    type && CARRIER_TYPES.has(type)
      ? findPrefix(data?.carriers, digits)
      : undefined;

  const international = parsed?.formatInternational() ?? typed.getChars();
  const formatted =
    international.replace(/\D/g, '') === callingCode + digits
      ? international
      : callingCode + digits;

  return {
    status: readStatus(cleaned, home, valid),
    e164: parsed?.number ?? `+${callingCode}${digits}`,
    international,
    national: parsed?.formatNational() ?? cleaned,
    callingCode,
    country,
    area: area?.name,
    carrier: carrier?.name,
    lineType: type && LINE_TYPES[type],
    timeZones: valid ? findTimeZones(type, callingCode, digits) : [],
    segments: splitNumber(callingCode, digits, formatted, area, carrier),
  };
};

export const lookup = (
  text: string,
  homeCountry: string | undefined,
): Lookup | undefined => {
  const cleaned = cleanNumber(text);
  const result = read(cleaned, homeCountry as CountryCode | undefined);
  if (
    result?.status === 'valid' ||
    cleaned.startsWith('+') ||
    cleaned.length < 8
  ) {
    return result;
  }
  const withPlus = read(`+${cleaned}`, undefined);
  return withPlus?.status === 'valid' ? withPlus : result;
};
