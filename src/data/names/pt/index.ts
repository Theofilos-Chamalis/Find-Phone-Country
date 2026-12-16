import type {LocalNames} from '..';

declare const require: (path: string) => never;

export const names: LocalNames = {
  countries: () => require('./countries.json'),
  areas: {
    55: () => require('./55.json'),
    238: () => require('./238.json'),
    239: () => require('./239.json'),
    244: () => require('./244.json'),
    245: () => require('./245.json'),
    258: () => require('./258.json'),
    351: () => require('./351.json'),
  },
};
