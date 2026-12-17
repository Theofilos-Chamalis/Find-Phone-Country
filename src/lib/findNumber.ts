import {findPhoneNumbersInText, type CountryCode} from 'libphonenumber-js/max';

import {lookup} from './lookup';
import {cleanNumber, toPlainDigits} from './number';

const LONGEST_TEXT = 5000;
const FEWEST_DIGITS = 3;

export const hasWords = (text: string): boolean =>
  /\p{L}/u.test(text.replace(/^\s*tel:/i, ''));

export const findNumber = (
  text: string,
  home: string | undefined,
): string | undefined => {
  const isOnlyNumber = !hasWords(text);
  if (isOnlyNumber && lookup(text, home)?.status === 'valid') {
    return text;
  }
  const [found] = findPhoneNumbersInText(
    toPlainDigits(text.normalize('NFKC').slice(0, LONGEST_TEXT)),
    home as CountryCode | undefined,
  );
  if (found) {
    return found.number.number;
  }
  return isOnlyNumber && cleanNumber(text).length >= FEWEST_DIGITS
    ? text
    : undefined;
};
