import type {LocalNames} from '..';

declare const require: (path: string) => never;

export const names: LocalNames = {
  countries: () => require('./countries.json'),
  areas: {
    966: () => require('./966.json'),
  },
};
