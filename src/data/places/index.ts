type PlaceNames = Record<string, Record<string, string | undefined> | undefined>;

declare const require: (path: string) => PlaceNames;

export const placeNames: Record<string, (() => PlaceNames) | undefined> = {
  de: () => require('./de.json'),
  es: () => require('./es.json'),
  fr: () => require('./fr.json'),
  id: () => require('./id.json'),
  pt: () => require('./pt.json'),
  tr: () => require('./tr.json'),
  ar: () => require('./ar.json'),
  hi: () => require('./hi.json'),
  ru: () => require('./ru.json'),
};
