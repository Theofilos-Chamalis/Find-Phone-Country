import type {NumberType} from 'libphonenumber-js/max';

import {isUsVoip} from './usVoip';

export type LineType =
  NonNullable<NumberType> | 'VIRTUAL' | 'PROMOTIONAL' | 'OFFICIAL';

const INDIAN_SERIES: [prefix: string, type: LineType][] = [
  ['140', 'PROMOTIONAL'],
  ['1600', 'OFFICIAL'],
  ['1601', 'OFFICIAL'],
];

const NUMBER_RENTERS =
  /^(cardboardfish|clx networks|compatel|interactive digital media|lancelot|messagebird|nextgen mobile|on ?off|simwood|telesign|tismi|twilio|voxbone)/i;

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
  if (carrier && NUMBER_RENTERS.test(carrier)) {
    return 'VIRTUAL';
  }
  const isUsLine = callingCode === '1' && type === 'FIXED_LINE_OR_MOBILE';
  return isUsLine && isUsVoip(digits) ? 'VOIP' : type;
};
