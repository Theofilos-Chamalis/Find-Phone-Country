import type {Lookup} from './lookup';
import {isSalesNumber} from './salesPrefixes';

export type Warning = 'fake' | 'unverified' | 'expensive' | 'sales';

const SPECIAL_NETWORKS = new Set(['870', '878', '881', '882', '883', '979']);
const NORTH_AMERICA = new Set(['US', 'CA', 'PR', 'VI', 'GU', 'AS', 'MP']);

const isAbroadBehindLocalCode = (
  {callingCode, country}: Lookup,
  home: string | undefined,
): boolean =>
  callingCode === '1' &&
  country !== undefined &&
  !NORTH_AMERICA.has(country.id) &&
  home !== undefined &&
  NORTH_AMERICA.has(home);

export const warningFor = (
  result: Lookup,
  home: string | undefined,
): Warning | undefined => {
  if (isSalesNumber(result.callingCode, result.nationalDigits)) {
    return 'sales';
  }
  if (
    result.lineType === 'PREMIUM_RATE' ||
    SPECIAL_NETWORKS.has(result.callingCode) ||
    isAbroadBehindLocalCode(result, home)
  ) {
    return 'expensive';
  }
  return undefined;
};

export const callWarningFor = (
  result: Lookup,
  home: string | undefined,
  isUnverified: boolean,
): Warning | undefined => {
  if (isUnverified) {
    return 'unverified';
  }
  const warning = warningFor(result, home);
  const isImpossible =
    result.status === 'invalid' || result.status === 'too-long';
  return warning ?? (isImpossible ? 'fake' : undefined);
};
