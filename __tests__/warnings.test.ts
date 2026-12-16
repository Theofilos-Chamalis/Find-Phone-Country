import {lookup} from '../src/lib/lookup';
import {callWarningFor, warningFor} from '../src/lib/warnings';

const typed = (number: string, home?: string) => {
  const result = lookup(number, home);
  return result && warningFor(result, home);
};

const calling = (number: string, {home = 'GR', isUnverified = false} = {}) => {
  const result = lookup(number, home);
  return result && callWarningFor(result, home, isUnverified);
};

test.each([
  ['+33162123456'],
  ['+33948123456'],
  ['+590947512345'],
  ['+262268812345'],
  ['+34400123456'],
  ['+390843123456'],
  ['+390844123456'],
  ['+553031234567'],
  ['+56809123456'],
  ['+51500123456'],
])('recognises the sales prefix of %s', number => {
  expect(typed(number)).toBe('sales');
});

test('recognises sales prefixes of calls in the same country', () => {
  expect(typed('0162123456', 'FR')).toBe('sales');
  expect(typed('400123456', 'ES')).toBe('sales');
});

test.each([
  ['+33142123456'],
  ['+34912345678'],
  ['+390612345678'],
  ['+5511912345678'],
  ['+56221234567'],
  ['+302310123456'],
])('finds nothing wrong with %s', number => {
  expect(calling(number)).toBeUndefined();
});

test('warns about numbers that are expensive to call back', () => {
  expect(typed('+34803123456')).toBe('expensive');
  expect(typed('+8816123456789')).toBe('expensive');
  expect(typed('+979123456789')).toBe('expensive');
});

test('warns North Americans about countries that look like a local area code', () => {
  expect(typed('+18762345678', 'US')).toBe('expensive');
  expect(calling('+18762345678', {home: 'CA'})).toBe('expensive');
  expect(typed('+17872345678', 'US')).toBeUndefined();
  expect(typed('+14165551234', 'US')).toBeUndefined();
  expect(typed('+18762345678', 'JM')).toBeUndefined();
  expect(typed('+18762345678', 'GR')).toBeUndefined();
});

test('warns about calls from numbers that cannot exist', () => {
  expect(calling('+15550100123')).toBe('fake');
  expect(calling('+123456789012345')).toBe('fake');
  expect(typed('+15550100123')).toBeUndefined();
});

test('leaves short service numbers alone', () => {
  expect(calling('13888')).toBeUndefined();
});

test('puts a failed network check first', () => {
  expect(calling('+302310123456', {isUnverified: true})).toBe('unverified');
});

test('treats sales numbers Google does not list as real', () => {
  const result = lookup('+390844123456', undefined);
  expect(result?.status).toBe('valid');
  expect(result?.country?.name).toBe('Italy');
  expect(result?.timeZones).toContain('Europe/Rome');
});

test('names no country when a shared code does not tell', () => {
  expect(lookup('+15550100123', undefined)?.country).toBeUndefined();
});
