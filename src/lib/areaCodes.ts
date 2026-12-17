import {localNames} from '../data/names';
import {joinDetails, language} from '../i18n';
import {englishName, type Country} from './countries';
import {fold} from './fold';
import {findTimeZones, translatePlace} from './places';
import {findPrefix} from './prefixes';

declare const require: (path: string) => Record<string, string | undefined>;

export type AreaCode = {
  code: string;
  name: string;
  others: string;
  searchable: string;
};

const loadRows = (country: string): string[][] => {
  const rows = require('../data/areaCodes.json')[country];
  return rows ? rows.split('\n').map(row => row.split('\t')) : [];
};

const isLatin = ({searchable}: AreaCode) => searchable < 'ɐ';

const byName = (a: AreaCode, b: AreaCode): number =>
  Number(isLatin(a)) - Number(isLatin(b)) ||
  (a.searchable < b.searchable ? -1 : 1);

export const listAreaCodes = ({id, name, code}: Country): AreaCode[] => {
  const local = localNames[language]?.areas[code]?.();
  const whole = englishName(id);
  const areaCodes = loadRows(id).map(([areaCode, place, ...places]) => {
    const placeName =
      place === whole
        ? name
        : (findPrefix(local, areaCode)?.name ?? translatePlace(code, place));
    const others = joinDetails(
      ...places.map(other => translatePlace(code, other)),
    );
    return {
      code: areaCode,
      name: placeName,
      others,
      searchable: fold([placeName, place, others, ...places].join('\n')),
    };
  });
  return language === 'en' ? areaCodes : areaCodes.sort(byName);
};

export const searchAreaCodes = (
  areaCodes: AreaCode[],
  query: string,
): AreaCode[] => {
  const wanted = fold(query.trim());
  if (!wanted) {
    return areaCodes;
  }
  if (/^\d+$/.test(wanted)) {
    const withoutZero = wanted.replace(/^0/, '');
    return areaCodes.filter(
      ({code}) => code.startsWith(wanted) || code.startsWith(withoutZero),
    );
  }
  const matches = areaCodes.filter(({searchable}) =>
    searchable.includes(wanted),
  );
  const isFirst = ({searchable}: AreaCode) => searchable.startsWith(wanted);
  return [
    ...matches.filter(isFirst),
    ...matches.filter(match => !isFirst(match)),
  ];
};

export const timeZonesOf = (
  {code}: Country,
  areaCodes: AreaCode[],
): string[] => {
  const [first] = areaCodes;
  const isOneArea = areaCodes.every(({name}) => name === first.name);
  return findTimeZones(
    'FIXED_LINE',
    code,
    isOneArea ? (first?.code ?? '') : '',
  );
};
