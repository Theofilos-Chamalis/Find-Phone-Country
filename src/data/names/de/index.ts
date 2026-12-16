import type {LocalNames} from '..';

declare const require: (path: string) => never;

export const names: LocalNames = {
  countries: () => require('./countries.json'),
  areas: {
    32: () => require('./32.json'),
    41: () => require('./41.json'),
    43: () => require('./43.json'),
    49: () => require('./49.json'),
    352: () => require('./352.json'),
  },
};
