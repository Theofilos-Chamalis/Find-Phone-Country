import type {NumberType} from 'libphonenumber-js/max';

import {localNames} from '../data/names';
import timezones from '../data/timezones.json';
import {language} from '../i18n';
import {englishName, type Country} from './countries';
import {findPrefix, type PrefixMatch, type PrefixTable} from './prefixes';

const MOBILES_WITH_AREA = new Set(['52', '54', '55', '62', '86']);
const AREA_TYPES = new Set(['FIXED_LINE', 'FIXED_LINE_OR_MOBILE']);

const hasArea = (type: NumberType, callingCode: string): boolean =>
  type === 'MOBILE'
    ? MOBILES_WITH_AREA.has(callingCode)
    : type !== undefined && AREA_TYPES.has(type);

export const findArea = (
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
  const localDigits = isArgentineMobile ? digits.slice(1) : digits;
  const match = findPrefix(table, localDigits);
  if (!match || (country && match.name === englishName(country.id))) {
    return undefined;
  }
  const local = findPrefix(
    localNames[language]?.areas[callingCode]?.(),
    localDigits,
  );
  return {prefix: match.prefix, name: local?.name ?? match.name};
};

export const findTimeZones = (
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
