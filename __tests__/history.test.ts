import storage from '@react-native-async-storage/async-storage';

import { addEntry, loadHistory } from '../src/lib/history';

jest.mock('@react-native-async-storage/async-storage', () => {
  const data = new Map<string, string>();
  return {
    __esModule: true,
    default: {
      getItem: async (key: string) => data.get(key) ?? null,
      setItem: async (key: string, value: string) => {
        data.set(key, value);
      },
      getAllKeys: async () => [...data.keys()],
      getMany: async (keys: string[]) =>
        Object.fromEntries(keys.map(key => [key, data.get(key) ?? null])),
      removeMany: async (keys: string[]) =>
        keys.forEach(key => data.delete(key)),
    },
  };
});

const old = (phone: string) =>
  JSON.stringify({ phone, carrier: '', countryOfOrigin: '', phoneType: '' });

test('imports history saved by version 4', async () => {
  await storage.setItem('1600000000000', old('+302310123456'));
  await storage.setItem('1600000001000', old('00493012345678'));
  await storage.setItem('1600000002000', old('302310123456'));
  await storage.setItem('1600000003000', 'not json');
  await storage.setItem('1600000004000', old('12'));

  const expected = [
    { number: '+302310123456', at: 1600000002000 },
    { number: '+493012345678', at: 1600000001000 },
  ];
  expect(await loadHistory('GR')).toEqual(expected);
  expect(await storage.getAllKeys()).toEqual(['history']);
  expect(await loadHistory('GR')).toEqual(expected);
});

test('moves a repeated number to the top', () => {
  const list = [
    { number: 'a', at: 1 },
    { number: 'b', at: 2 },
  ];
  expect(addEntry(list, { number: 'b', at: 3 })).toEqual([
    { number: 'b', at: 3 },
    { number: 'a', at: 1 },
  ]);
});
