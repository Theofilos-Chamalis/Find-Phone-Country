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

test('names the Indian series for promotions and banks', () => {
  expect(typeOf('+911401234567')).toBe('PROMOTIONAL');
  expect(typeOf('+911600123456')).toBe('OFFICIAL');
  expect(typeOf('+919876543210')).toBe('MOBILE');
});

test('explains the types people may not know', () => {
  expect(noteOf('+815012345678')).toBe('Runs over the internet');
  expect(noteOf('+919876543210')).toBeUndefined();
});
