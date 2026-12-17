import {
  listAreaCodes,
  searchAreaCodes,
  timeZonesOf,
} from '../src/lib/areaCodes';
import {getCountry, listCountries} from '../src/lib/countries';

const areaCodesOf = (country: string) => listAreaCodes(getCountry(country)!);

const nameOf = (country: string, wanted: string) =>
  areaCodesOf(country).find(({code}) => code === wanted)?.name;

const zonesOf = (country: string) =>
  timeZonesOf(getCountry(country)!, areaCodesOf(country));

test.each([
  ['GR', '231', 'Thessaloniki'],
  ['GB', '20', 'London'],
  ['DE', '89', 'Munich'],
  ['US', '212', 'New York, NY'],
  ['JP', '3', 'Tokyo'],
  ['ES', '91', 'Madrid'],
  ['IN', '11', 'New Delhi'],
  ['JM', '876', 'Jamaica'],
])('knows that in %s the code %s is %s', (country, code, name) => {
  expect(nameOf(country, code)).toBe(name);
});

test('flags exactly the countries that have area codes', () => {
  for (const country of listCountries()) {
    expect(listAreaCodes(country).length > 0).toBe(
      country.hasAreaCodes ?? false,
    );
  }
});

test('searches places and codes', () => {
  const codes = areaCodesOf('DE');
  const firstName = (query: string) => searchAreaCodes(codes, query)[0]?.name;
  expect(firstName('munich')).toBe('Munich');
  expect(firstName('089')).toBe('Munich');
  expect(firstName('wurzburg')).toBe('Würzburg');
  expect(searchAreaCodes(codes, 'nowhere at all')).toEqual([]);
});

test('knows the time only where it is the same everywhere', () => {
  expect(zonesOf('GR')).toEqual(['Europe/Athens']);
  expect(zonesOf('JM')).toEqual(['America/Jamaica']);
  expect(zonesOf('US').length).toBeGreaterThan(1);
});
