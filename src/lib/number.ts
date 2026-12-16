import {AsYouType, type CountryCode} from 'libphonenumber-js/max';

export const cleanNumber = (text: string): string => {
  const trimmed = text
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
