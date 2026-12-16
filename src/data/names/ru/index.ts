import type {LocalNames} from '..';

declare const require: (path: string) => never;

export const names: LocalNames = {
  countries: () => require('./countries.json'),
  areas: {
    7: () => require('./7.json'),
    373: () => require('./373.json'),
    374: () => require('./374.json'),
    375: () => require('./375.json'),
  },
};
