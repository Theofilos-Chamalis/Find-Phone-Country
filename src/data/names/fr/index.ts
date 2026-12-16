import type {LocalNames} from '..';

declare const require: (path: string) => never;

export const names: LocalNames = {
  countries: () => require('./countries.json'),
  areas: {
    32: () => require('./32.json'),
    41: () => require('./41.json'),
    212: () => require('./212.json'),
    222: () => require('./222.json'),
    225: () => require('./225.json'),
    228: () => require('./228.json'),
    229: () => require('./229.json'),
    230: () => require('./230.json'),
    242: () => require('./242.json'),
    243: () => require('./243.json'),
    269: () => require('./269.json'),
    290: () => require('./290.json'),
    352: () => require('./352.json'),
  },
};
