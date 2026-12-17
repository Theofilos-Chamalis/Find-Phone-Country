import data from '../data/countries.json';
import {localNames} from '../data/names';
import {language} from '../i18n';

export type Country = {
  id: string;
  name: string;
  code: string;
  portable: boolean;
  main?: boolean;
  hasAreaCodes?: boolean;
};

const table = data as Record<string, Omit<Country, 'id'>>;
const translated = localNames[language]?.countries();

const read = (id: string): Country => ({
  id,
  ...table[id],
  name: translated?.[id] ?? table[id].name,
});

export const getCountry = (id: string | undefined): Country | undefined =>
  id && table[id] ? read(id) : undefined;

export const mainCountryOf = (callingCode: string): Country | undefined =>
  getCountry(
    Object.keys(table).find(
      id => table[id].main && table[id].code === callingCode,
    ),
  );

export const listCountries = (): Country[] =>
  Object.keys(translated ?? table).map(read);

export const englishName = (id: string): string => table[id].name;

export const flagOf = (id: string): string =>
  String.fromCodePoint(
    ...[...id].map(letter => 0x1f1a5 + letter.charCodeAt(0)),
  );
