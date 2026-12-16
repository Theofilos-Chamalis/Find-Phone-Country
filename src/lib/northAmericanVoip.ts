declare const require: (path: string) => Record<string, string>;

const OFFICE_WIDTH = 3;
const RECORD_WIDTH = 5;

export const isNorthAmericanVoip = (digits: string): boolean => {
  const records =
    require('../data/northAmericanVoip.json')[digits.slice(0, 3)] ?? '';
  const office = digits.slice(3, 6);
  let low = 0;
  let high = records.length / RECORD_WIDTH - 1;
  while (low <= high) {
    const middle = Math.floor((low + high) / 2);
    const at = middle * RECORD_WIDTH;
    const found = records.slice(at, at + OFFICE_WIDTH);
    if (found === office) {
      const blocks = parseInt(
        records.slice(at + OFFICE_WIDTH, at + RECORD_WIDTH),
        32,
      );
      return ((blocks >> Number(digits[6])) & 1) === 1;
    }
    if (found < office) {
      low = middle + 1;
    } else {
      high = middle - 1;
    }
  }
  return false;
};
