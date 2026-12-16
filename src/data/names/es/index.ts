import type {LocalNames} from '..';

declare const require: (path: string) => never;

export const names: LocalNames = {
  countries: () => require('./countries.json'),
  areas: {
    34: () => require('./34.json'),
    52: () => require('./52.json'),
    54: () => require('./54.json'),
    56: () => require('./56.json'),
    57: () => require('./57.json'),
    58: () => require('./58.json'),
    228: () => require('./228.json'),
    230: () => require('./230.json'),
  },
};
