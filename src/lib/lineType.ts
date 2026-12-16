import type {NumberType} from 'libphonenumber-js/max';

import {isNumberRenter} from './carriers';
import {isNorthAmericanVoip} from './northAmericanVoip';

export type LineType =
  NonNullable<NumberType> | 'VIRTUAL' | 'PROMOTIONAL' | 'OFFICIAL';

const INDIAN_SERIES: [prefix: string, type: LineType][] = [
  ['140', 'PROMOTIONAL'],
  ['1600', 'OFFICIAL'],
  ['1601', 'OFFICIAL'],
];

export const refineLineType = (
  type: NumberType,
  callingCode: string,
  digits: string,
  carrier: string | undefined,
): LineType | undefined => {
  if (callingCode === '91') {
    const series = INDIAN_SERIES.find(([prefix]) => digits.startsWith(prefix));
    return series?.[1] ?? type;
  }
  if (carrier && isNumberRenter(carrier)) {
    return 'VIRTUAL';
  }
  return callingCode === '1' &&
    type === 'FIXED_LINE_OR_MOBILE' &&
    isNorthAmericanVoip(digits)
    ? 'VOIP'
    : type;
};
