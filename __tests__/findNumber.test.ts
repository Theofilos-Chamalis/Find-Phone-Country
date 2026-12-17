import {findNumber} from '../src/lib/findNumber';
import {cleanNumber} from '../src/lib/number';
import {nextText} from '../src/lib/typing';

test.each([
  ['Room 12, call +30 2310 123456', 'GR', '+302310123456'],
  ['Call me on 2310 123456 or 6971234567', 'GR', '+302310123456'],
  [
    'Hi, my new number is +44 20 7946 0958. See you at 5',
    'GR',
    '+442079460958',
  ],
  ['+1 212-555-0123 ext. 45', 'US', '+12125550123'],
  ['+1 650 253 0000 x123', 'GR', '+16502530000'],
  ['اتصل بي على ٠١٠٠١٢٣٤٥٦٧', 'EG', '+201001234567'],
  ['شماره من ۰۹۱۲۳۴۵۶۷۸۹ است', 'IR', '+989123456789'],
  ['मेरा नंबर ९८७६५४३२१० है', 'IN', '+919876543210'],
])('finds the number in %s', (text, home, number) => {
  expect(findNumber(text, home)).toBe(number);
});

test.each([
  ['+44 (0)20 7946 0958', 'GR'],
  ['011 30 2310 123456', 'US'],
  ['tel:+302310123456', 'GR'],
  ['2310 12345', 'GR'],
])('keeps %s, which is only a number', (text, home) => {
  expect(findNumber(text, home)).toBe(text);
});

test.each(['hello', '', '12', 'See you at 5', 'Order 12345'])(
  'finds nothing in “%s”',
  text => {
    expect(findNumber(text, 'GR')).toBeUndefined();
  },
);

test('reads digits of other scripts', () => {
  expect(cleanNumber('+٣٠ ٢٣١٠ ١٢٣٤٥٦')).toBe('+302310123456');
  expect(cleanNumber('۰۹۱۲')).toBe('0912');
  expect(cleanNumber('९८७६')).toBe('9876');
});

test('finds the number in text pasted into the field', () => {
  expect(nextText('', 'Room 12, call +30 2310 123456', 'GR')).toBe(
    '+30 231 012 3456',
  );
});
