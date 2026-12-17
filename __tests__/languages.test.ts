import type {Lookup} from '../src/lib/lookup';

const languages = ['ar', 'de', 'en', 'es', 'fr', 'hi', 'id', 'pt', 'ru', 'tr'];

const loadIn = <T>(language: string, load: () => T): T => {
  let loaded: T | undefined;
  jest.isolateModules(() => {
    jest.doMock('../src/native/NativePhoneTools', () => ({
      __esModule: true,
      default: {getLanguage: () => language, uses24HourClock: () => true},
    }));
    loaded = load();
  });
  return loaded as T;
};

const lookupIn = (language: string, number: string): Lookup | undefined =>
  loadIn(
    language,
    () => require('../src/lib/lookup') as typeof import('../src/lib/lookup'),
  ).lookup(number, undefined);

test('names countries in the language of the phone', () => {
  expect(
    languages.map(
      language => lookupIn(language, '+498912345678')?.country?.name,
    ),
  ).toEqual([
    'ألمانيا',
    'Deutschland',
    'Germany',
    'Alemania',
    'Allemagne',
    'जर्मनी',
    'Jerman',
    'Alemanha',
    'Германия',
    'Almanya',
  ]);
});

test('names areas in the local language when Google has them', () => {
  expect(lookupIn('de', '+498912345678')?.area).toBe('München');
  expect(lookupIn('ru', '+74951234567')?.area).toBe('г. Москва');
  expect(lookupIn('fr', '+498912345678')?.area).toBe('Munich');
  expect(lookupIn('de', '+498912345678')?.segments[1].text).toBe('89');
});

test('names areas abroad in the language of the phone', () => {
  const areasOf = (number: string) =>
    ['ar', 'de', 'hi', 'ru', 'tr'].map(
      language => lookupIn(language, number)?.area,
    );
  expect(areasOf('+302310123456')).toEqual([
    'سالونيك',
    'Thessaloniki',
    'थेसालोनिकी',
    'Салоники',
    'Selanik',
  ]);
  expect(areasOf('+13125550123')).toEqual([
    'شيكاغو، إلينوي',
    'Chicago, Illinois',
    'शिकागो, इलिनॉय',
    'Чикаго, Иллинойс',
    'Şikago, Illinois',
  ]);
  expect(lookupIn('hi', '+911123456789')?.area).toBe('नई दिल्ली');
});

test('lists area codes in the alphabet of the phone', () => {
  const {listAreaCodes, searchAreaCodes} = loadIn(
    'ru',
    () =>
      require('../src/lib/areaCodes') as typeof import('../src/lib/areaCodes'),
  );
  const areaCodes = listAreaCodes({
    id: 'US',
    name: 'США',
    code: '1',
    portable: true,
  });
  const names = areaCodes.map(({name}) => name);
  expect(names[0]).toBe('Айдахо');
  expect(names).toContain('Нью-Йорк');
  for (const query of ['Davenport', 'Давенпорт']) {
    expect(searchAreaCodes(areaCodes, query).map(({code}) => code)).toContain(
      '563',
    );
  }
});

test('falls back to English for other languages', () => {
  expect(lookupIn('el', '+302310123456')?.country?.name).toBe('Greece');
});

test.each(languages)('has every text in %s', language => {
  const {strings, language: used} = loadIn(
    language,
    () => require('../src/i18n') as typeof import('../src/i18n'),
  );
  expect(used).toBe(language);
  for (const value of Object.values(strings)) {
    const text = typeof value === 'function' ? value('X1') : value;
    expect(text.trim()).not.toBe('');
    if (typeof value === 'function') {
      expect(text).toContain('X1');
    }
  }
});
