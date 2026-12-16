import {lookup} from '../src/lib/lookup';
import {nextText} from '../src/lib/typing';

const type = (keys: string, home?: string) =>
  [...keys].reduce((text, key) => nextText(text, text + key, home), '');

const parts = (number: string) =>
  lookup(number, undefined)?.segments.map(({text}) => text);

describe('lookup', () => {
  test('finds the area of a landline', () => {
    expect(lookup('+302310123456', undefined)).toMatchObject({
      status: 'valid',
      country: {id: 'GR', name: 'Greece'},
      area: 'Thessaloniki',
      lineType: 'FIXED_LINE',
      timeZones: ['Europe/Athens'],
      segments: [
        {kind: 'country', digits: '30', text: '+30'},
        {kind: 'area', digits: '231', text: '231'},
        {kind: 'line', digits: '0123456', text: '012 3456'},
      ],
    });
  });

  test('finds the carrier of a mobile and flags portable countries', () => {
    expect(lookup('+306971234567', undefined)).toMatchObject({
      status: 'valid',
      carrier: 'Cosmote',
      lineType: 'MOBILE',
      country: {portable: true},
      segments: [{kind: 'country'}, {kind: 'carrier'}, {kind: 'line'}],
    });
  });

  test('uses the home country for national numbers', () => {
    expect(lookup('4155552671', 'US')).toMatchObject({
      status: 'valid',
      e164: '+14155552671',
    });
    expect(lookup('2310123456', 'GR')).toMatchObject({area: 'Thessaloniki'});
    expect(lookup('4155552671', 'US')?.segments.map(({text}) => text)).toEqual([
      '+1',
      '415',
      '555 2671',
    ]);
  });

  test('accepts 00, a missing plus, tel links and full-width digits', () => {
    expect(lookup('00493012345678', 'US')?.area).toBe('Berlin');
    expect(lookup('493012345678', 'US')?.area).toBe('Berlin');
    expect(lookup('tel:+49-30-12345678', 'US')?.area).toBe('Berlin');
    expect(lookup('＋４９３０１２３４５６７８', 'US')?.area).toBe('Berlin');
  });

  test('reads the area of Argentine and Brazilian mobiles', () => {
    expect(lookup('+5491143214321', undefined)?.area).toMatch(/Buenos Aires/);
    expect(lookup('+5511961234567', undefined)?.area).toMatch(/São Paulo/);
  });

  test('splits a number where people do', () => {
    expect(parts('+5511961234567')).toEqual(['+55', '11', '96123 4567']);
    expect(parts('+393331234567')).toEqual(['+39', '333', '123 4567']);
    expect(parts('+919876543210')).toEqual(['+91', '98765', '43210']);
    expect(parts('+33612345678')).toEqual(['+33', '6 12', '34 56 78']);
  });

  test('tells shared calling codes apart', () => {
    expect(lookup('+77012345678', undefined)?.country?.id).toBe('KZ');
    expect(lookup('+12423456789', undefined)?.country?.id).toBe('BS');
  });

  test('explains what is wrong', () => {
    expect(lookup('+3069712', undefined)).toMatchObject({
      status: 'incomplete',
      country: {id: 'GR'},
    });
    expect(lookup('+302310123456789', undefined)?.status).toBe('too-long');
    expect(lookup('+300000000000', undefined)?.status).toBe('invalid');
    expect(lookup('', 'GR')).toBeUndefined();
    expect(lookup('hello', 'GR')).toBeUndefined();
    expect(lookup('+', undefined)).toBeUndefined();
  });

  test('gives every time zone when a number covers several', () => {
    expect(lookup('+34612345678', undefined)?.timeZones).toEqual([
      'Atlantic/Canary',
      'Europe/Madrid',
    ]);
  });
});

describe('typing', () => {
  test('formats as you type', () => {
    expect(type('+302310123456')).toBe('+30 231 012 3456');
    expect(type('4155552671', 'US')).toBe('(415) 555-2671');
    expect(type('0030231')).toBe('+30 231');
  });

  test('deletes through spacing', () => {
    let text = '+30 231 012 3456';
    for (let i = 0; i < 13; i++) {
      text = nextText(text, text.slice(0, -1), undefined);
    }
    expect(text).toBe('');
  });

  test('keeps an edit in the middle where it was made', () => {
    expect(nextText('+30 231 012 3456', '+30 21 012 3456', undefined)).toBe(
      '+30 21 012 3456',
    );
  });

  test('reformats a pasted number', () => {
    expect(nextText('', 'tel: +44 (0)20-7946 0958', 'GR')).toMatch(/^\+44/);
  });
});
