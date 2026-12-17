import {parsePhoneNumberFromString} from 'libphonenumber-js/max';

const FILLERS = ['2345678901', '5555555555', '0000000000', '1234567890'];
const LONGEST = 11;
const SHORTEST = 8;
const MOST_PLACES = 4;
const NORTH_AMERICA = '1';
const SPAIN = '34';
const INDIA = '91';
const LONGEST_INDIAN_CODE = 4;
const CODES_ARE_CARRIERS = new Set(['CI']);
const NORTH_AMERICAN_CODES = Array.from({length: 800}, (_, at) =>
  String(200 + at),
);
const SHARED_CODES = new Set([NORTH_AMERICA, '44']);

const findExample = (callingCode, prefix) => {
  for (let length = LONGEST; length >= SHORTEST; length--) {
    for (const filler of FILLERS) {
      const digits = (prefix + filler).slice(0, length);
      const number = parsePhoneNumberFromString(`+${callingCode}${digits}`);
      if (number?.isValid() && number.getType()?.startsWith('FIXED_LINE')) {
        return number;
      }
    }
  }
  return undefined;
};

const readAreaCode = (callingCode, prefix, number) => {
  if (callingCode === NORTH_AMERICA) {
    return prefix.slice(0, 3);
  }
  if (callingCode === SPAIN) {
    return prefix;
  }
  const [, area, ...rest] = number.formatInternational().split(' ');
  const code = rest.length ? area.replace(/\D/g, '') : undefined;
  return callingCode === INDIA ? code?.slice(0, LONGEST_INDIAN_CODE) : code;
};

const compareNames = new Intl.Collator('en').compare;

const tidyName = name => name.replace(/\s*[/,]\s*/g, ', ');

const rankPlaces = (code, places) => {
  const sizes = new Map();
  for (const [prefix, name] of places) {
    const size =
      prefix === code ? Infinity : 10 ** (code.length - prefix.length);
    sizes.set(name, (sizes.get(name) ?? 0) + size);
  }
  return [...sizes]
    .sort(([a, sizeA], [b, sizeB]) => sizeB - sizeA || (a < b ? -1 : 1))
    .map(([name]) => tidyName(name))
    .slice(0, MOST_PLACES);
};

const hasOwnCodes = ({code, leadingDigits}) =>
  code === NORTH_AMERICA && leadingDigits !== undefined;

const isAreaCode = (code, leadingDigits) =>
  new RegExp(`^(?:${leadingDigits})`).test(code);

const groupByAreaCode = (areas, countries) => {
  const groups = {};
  const add = (id, code, prefix, name) => {
    const codes = (groups[id] ??= new Map());
    codes.set(code, (codes.get(code) ?? new Map()).set(prefix, name));
  };
  for (const [id, country] of Object.entries(countries)) {
    if (hasOwnCodes(country)) {
      NORTH_AMERICAN_CODES.filter(areaCode =>
        isAreaCode(areaCode, country.leadingDigits),
      ).forEach(areaCode => add(id, areaCode, areaCode, country.name));
    }
  }
  for (const [callingCode, entries] of Object.entries(areas)) {
    for (const [prefix, name] of entries) {
      const digits = prefix.slice(callingCode.length);
      const number = findExample(callingCode, digits);
      const country = number?.country;
      const code = country && readAreaCode(callingCode, digits, number);
      if (code && name && !hasOwnCodes(countries[country])) {
        add(country, code, digits, name);
      }
    }
  }
  return groups;
};

const isUseful = (id, rows, {name, code}) =>
  SHARED_CODES.has(code) ||
  (!CODES_ARE_CARRIERS.has(id) &&
    new Set(rows.map(([, place]) => place).filter(place => place !== name))
      .size > 1);

export const listAreaCodes = (areas, countries) =>
  Object.fromEntries(
    Object.entries(groupByAreaCode(areas, countries))
      .sort(([a], [b]) => (a < b ? -1 : 1))
      .map(([id, codes]) => [
        id,
        [...codes]
          .sort(([a], [b]) => (a < b ? -1 : 1))
          .map(([code, places]) => [code, ...rankPlaces(code, places)])
          .sort(([, a], [, b]) => compareNames(a, b)),
      ])
      .filter(([id, rows]) => isUseful(id, rows, countries[id]))
      .map(([id, rows]) => [id, rows.map(row => row.join('\t')).join('\n')]),
  );
