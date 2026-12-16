import data from '../data/countries.json';

export type Country = {
  id: string;
  name: string;
  code: string;
  portable: boolean;
};

const table = data as Record<string, Omit<Country, 'id'>>;

export const getCountry = (id: string | undefined): Country | undefined =>
  id && table[id] ? { id, ...table[id] } : undefined;

export const listCountries = (): Country[] =>
  Object.keys(table)
    .map(id => ({ id, ...table[id] }))
    .sort((a, b) => a.name.localeCompare(b.name));

export const flagOf = (id: string): string =>
  String.fromCodePoint(
    ...[...id].map(letter => 0x1f1a5 + letter.charCodeAt(0)),
  );
