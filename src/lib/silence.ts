import CallCard from '../native/NativeCallCard';
import type {Lookup} from './lookup';
import type {Warning} from './warnings';

export type SilenceRules = {
  fake: boolean;
  sales: boolean;
  countries: string[];
};

const NO_RULES: SilenceRules = {fake: false, sales: false, countries: []};

export const isSilencing = ({fake, sales, countries}: SilenceRules): boolean =>
  fake || sales || countries.length > 0;

export const loadSilenceRules = (): SilenceRules => {
  const saved = CallCard.getSilenceRules();
  return saved ? {...NO_RULES, ...JSON.parse(saved)} : NO_RULES;
};

export const saveSilenceRules = (rules: SilenceRules) =>
  CallCard.setSilenceRules(isSilencing(rules) ? JSON.stringify(rules) : '');

export const isUnwanted = (
  {country}: Lookup,
  warning: Warning | undefined,
  rules: SilenceRules,
): boolean =>
  (rules.fake && (warning === 'fake' || warning === 'unverified')) ||
  (rules.sales && warning === 'sales') ||
  (country !== undefined && rules.countries.includes(country.id));
