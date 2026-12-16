import type {Lookup} from './lookup';
import {isSalesNumber} from './salesPrefixes';

export type Warning = 'fake' | 'unverified' | 'expensive' | 'sales';

const SPECIAL_NETWORKS = new Set(['870', '878', '881', '882', '883', '979']);

export const warningFor = (result: Lookup): Warning | undefined => {
  if (isSalesNumber(result.callingCode, result.nationalDigits)) {
    return 'sales';
  }
  if (
    result.lineType === 'PREMIUM_RATE' ||
    SPECIAL_NETWORKS.has(result.callingCode)
  ) {
    return 'expensive';
  }
  return undefined;
};

export const callWarningFor = (
  result: Lookup,
  isUnverified: boolean,
): Warning | undefined => {
  if (isUnverified) {
    return 'unverified';
  }
  const warning = warningFor(result);
  const isImpossible =
    result.status === 'invalid' || result.status === 'too-long';
  return warning ?? (isImpossible ? 'fake' : undefined);
};
