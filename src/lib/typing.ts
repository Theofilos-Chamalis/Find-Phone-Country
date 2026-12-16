import { cleanNumber, formatTyped } from './lookup';

const MAX_DIGITS = 17;

export const nextText = (
  previous: string,
  next: string,
  home: string | undefined,
): string => {
  if (!next.trim()) {
    return '';
  }
  const before = cleanNumber(previous);
  let after = cleanNumber(next);
  const removedSpacing =
    next.length < previous.length &&
    previous.startsWith(next) &&
    before === after;
  if (removedSpacing) {
    after = after.slice(0, -1);
  }
  if (after.length > MAX_DIGITS && after.length > before.length) {
    return next.length === previous.length + 1
      ? previous
      : formatTyped(after.slice(0, MAX_DIGITS), home);
  }
  const editedInside =
    !next.startsWith(previous) && !previous.startsWith(next) && previous !== '';
  return editedInside && Math.abs(next.length - previous.length) === 1
    ? next.replace(/[^\d+ ()\-/.]/g, '')
    : formatTyped(after, home);
};
