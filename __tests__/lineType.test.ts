import {lineTypeNote} from '../src/lib/lineTypeTexts';
import {lookup} from '../src/lib/lookup';

const typeOf = (number: string) => lookup(number, undefined)?.lineType;

const noteOf = (number: string) => lineTypeNote(lookup(number, undefined)!);

test('recognises internet numbers that a country keeps apart', () => {
  expect(typeOf('+33948000000')).toBe('VOIP');
  expect(typeOf('+815012345678')).toBe('VOIP');
});

test('recognises US blocks held by internet phone companies', () => {
  expect(typeOf('+12022273000')).toBe('VOIP');
  expect(typeOf('+12022078000')).toBe('FIXED_LINE_OR_MOBILE');
  expect(noteOf('+12022273000')).toBe('May have switched since');
});

test('recognises companies that rent out numbers', () => {
  expect(typeOf('+33780911111')).toBe('VIRTUAL');
  expect(typeOf('+33612345678')).toBe('MOBILE');
});

test('recognises Canadian codes held by internet phone companies', () => {
  expect(typeOf('+12042021234')).toBe('VOIP');
});

test.each([
  ['+302100142345', 'Zadarma'],
  ['+34822272123', 'Twilio'],
  ['+4920187462123', 'Twilio'],
  ['+31853210123', 'Twilio'],
  ['+33189623456', 'Onoff'],
  ['+33187651234', 'DIDWW'],
  ['+441135191234', 'Twilio'],
  ['+441133471234', 'TTNC'],
])('recognises that %s was rented out by %s', (number, carrier) => {
  expect(lookup(number, undefined)).toMatchObject({
    lineType: 'VIRTUAL',
    carrier,
  });
});

test('keeps British landlines of ordinary providers as landlines', () => {
  expect(typeOf('+441132001234')).toBe('FIXED_LINE');
});

test('keeps toll-free and premium types of rented numbers', () => {
  expect(typeOf('+33801240000')).toBe('TOLL_FREE');
});

test('names the Indian series for promotions and banks', () => {
  expect(typeOf('+911401234567')).toBe('PROMOTIONAL');
  expect(typeOf('+911600123456')).toBe('OFFICIAL');
  expect(typeOf('+919876543210')).toBe('MOBILE');
});

test('explains the types people may not know', () => {
  expect(noteOf('+815012345678')).toBe('Runs over the internet');
  expect(noteOf('+919876543210')).toBeUndefined();
});
