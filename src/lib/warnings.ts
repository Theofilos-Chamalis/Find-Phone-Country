import type {Lookup} from './lookup';

export type Warning = 'fake' | 'unverified' | 'expensive' | 'sales';

type SalesPrefixes = {
  prefixes: string[];
  digits: number[];
};

const SALES_PREFIXES: Record<string, SalesPrefixes> = {
  '33': {
    prefixes: [
      '162',
      '163',
      '270',
      '271',
      '377',
      '378',
      '424',
      '425',
      '568',
      '569',
      '948',
      '949',
    ],
    digits: [9],
  },
  '34': {prefixes: ['400'], digits: [9]},
  '39': {prefixes: ['0843', '0844'], digits: [9, 10, 11]},
  '55': {prefixes: ['303'], digits: [10]},
  '56': {prefixes: ['809'], digits: [9, 10]},
  '262': {prefixes: ['2688', '2689', '9478', '9479'], digits: [9]},
  '590': {prefixes: ['5987', '9475'], digits: [9]},
  '594': {prefixes: ['5988', '9476'], digits: [9]},
  '596': {prefixes: ['5989', '9477'], digits: [9]},
};

const SPECIAL_NETWORKS = new Set(['870', '878', '881', '882', '883', '979']);

const isSalesNumber = ({callingCode, nationalDigits}: Lookup): boolean => {
  const rule = SALES_PREFIXES[callingCode];
  return (
    rule !== undefined &&
    rule.digits.includes(nationalDigits.length) &&
    rule.prefixes.some(prefix => nationalDigits.startsWith(prefix))
  );
};

export const warningFor = (result: Lookup): Warning | undefined => {
  if (isSalesNumber(result)) {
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
