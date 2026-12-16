import {
  AsYouType,
  parsePhoneNumberFromString,
  validatePhoneNumberLength,
  type CountryCode,
} from 'libphonenumber-js/max';

import {codes} from '../data/codes';
import {getCountry, mainCountryOf, type Country} from './countries';
import {refineLineType, type LineType} from './lineType';
import {cleanNumber} from './number';
import {findArea, findTimeZones} from './places';
import {findPrefix} from './prefixes';
import {isSalesNumber} from './salesPrefixes';
import {splitNumber, type Segment} from './segments';

export type LookupStatus = 'incomplete' | 'too-long' | 'invalid' | 'valid';

export type Lookup = {
  status: LookupStatus;
  e164: string;
  international: string;
  national: string;
  callingCode: string;
  nationalDigits: string;
  country?: Country;
  area?: string;
  carrier?: string;
  lineType?: LineType;
  timeZones: string[];
  segments: Segment[];
};

const CARRIER_TYPES = new Set(['MOBILE', 'FIXED_LINE_OR_MOBILE', 'PAGER']);

const SHARED_CODES = new Set(['1', '7']);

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
  const digits =
    parsed?.nationalNumber ?? typed.getNumber()?.nationalNumber ?? '';
  const valid = parsed?.isValid() || isSalesNumber(callingCode, digits);
  const type = valid ? parsed?.getType() : undefined;
  const country =
    getCountry(
      parsed?.country ??
        typed.getCountry() ??
        (cleaned.startsWith('+') ? undefined : home),
    ) ??
    (SHARED_CODES.has(callingCode) ? undefined : mainCountryOf(callingCode));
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
    nationalDigits: digits,
    country,
    area: area?.name,
    carrier: carrier?.name,
    lineType: refineLineType(type, callingCode, digits, carrier?.name),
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
