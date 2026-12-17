import {AsYouType, type CountryCode} from 'libphonenumber-js/max';

const OTHER_ZEROS = [0x660, 0x6f0, 0x966];

export const toPlainDigits = (text: string): string =>
  text.replace(/[٠-٩۰-۹०-९]/g, digit => {
    const code = digit.charCodeAt(0);
    const zero = OTHER_ZEROS.find(start => code >= start && code < start + 10);
    return String(code - (zero ?? code));
  });

export const cleanNumber = (text: string): string => {
  const trimmed = toPlainDigits(text)
    .normalize('NFKC')
    .replace(/^\s*tel:/i, '')
    .trim();
  const digits = trimmed.replace(/\D/g, '');
  if (/^\(?\+/.test(trimmed)) {
    return `+${digits}`;
  }
  return digits.startsWith('00') ? `+${digits.slice(2)}` : digits;
};

export const formatTyped = (text: string, home: string | undefined): string => {
  const cleaned = cleanNumber(text);
  return cleaned.length > 3
    ? new AsYouType(home as CountryCode | undefined).input(cleaned)
    : cleaned;
};
