import type {NumberType} from 'libphonenumber-js/max';

import renterNames from './numberRenters.json';
import {findPrefix, type PrefixMatch, type PrefixTable} from './prefixes';

declare const require: (path: string) => Record<string, PrefixTable>;

const CARRIER_TYPES = new Set(['MOBILE', 'FIXED_LINE_OR_MOBILE', 'PAGER']);
const RENTED_TYPES = new Set([
  'MOBILE',
  'FIXED_LINE',
  'FIXED_LINE_OR_MOBILE',
  'VOIP',
]);
const RENTERS = renterNames.map(name => name.toLowerCase());

export const isNumberRenter = (carrier: string): boolean => {
  const name = carrier.toLowerCase();
  return RENTERS.some(renter => name.startsWith(renter));
};

const findRenter = (
  callingCode: string,
  digits: string,
): PrefixMatch | undefined =>
  findPrefix(require('../data/rentedNumbers.json')[callingCode], digits);

export const findCarrier = (
  table: PrefixTable | undefined,
  type: NumberType,
  callingCode: string,
  digits: string,
): PrefixMatch | undefined => {
  if (!type) {
    return undefined;
  }
  return (
    (RENTED_TYPES.has(type) ? findRenter(callingCode, digits) : undefined) ??
    (CARRIER_TYPES.has(type) ? findPrefix(table, digits) : undefined)
  );
};
