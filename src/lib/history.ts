import storage from '@react-native-async-storage/async-storage';

import { lookup } from './lookup';

export type HistoryEntry = {
  number: string;
  at: number;
};

const HISTORY_KEY = 'history';
const HOME_KEY = 'home';
const LIMIT = 200;

export const addEntry = (
  entries: HistoryEntry[],
  entry: HistoryEntry,
): HistoryEntry[] =>
  [entry, ...entries.filter(({ number }) => number !== entry.number)].slice(
    0,
    LIMIT,
  );

const isEntry = (value: unknown): value is HistoryEntry =>
  typeof value === 'object' &&
  value !== null &&
  typeof (value as HistoryEntry).number === 'string' &&
  typeof (value as HistoryEntry).at === 'number';

const parseEntries = (json: string | null): HistoryEntry[] => {
  try {
    const value: unknown = JSON.parse(json ?? '[]');
    return Array.isArray(value) ? value.filter(isEntry) : [];
  } catch {
    return [];
  }
};

const readOldNumber = (
  json: string | null,
  home: string,
): string | undefined => {
  try {
    const { phone } = JSON.parse(json ?? '{}') as { phone?: unknown };
    if (typeof phone !== 'string') {
      return undefined;
    }
    const result = lookup(phone, home);
    return result?.status === 'valid' ? result.e164 : undefined;
  } catch {
    return undefined;
  }
};

const importOldHistory = async (home: string): Promise<HistoryEntry[]> => {
  const oldKeys = (await storage.getAllKeys()).filter(key =>
    /^\d{13}$/.test(key),
  );
  if (!oldKeys.length) {
    return [];
  }
  const records = await storage.getMany(oldKeys);
  const entries = oldKeys.sort().reduce<HistoryEntry[]>((list, key) => {
    const number = readOldNumber(records[key], home);
    return number ? addEntry(list, { number, at: Number(key) }) : list;
  }, []);
  await storage.setItem(HISTORY_KEY, JSON.stringify(entries));
  await storage.removeMany(oldKeys);
  return entries;
};

export const loadHistory = async (home: string): Promise<HistoryEntry[]> => {
  const saved = await storage.getItem(HISTORY_KEY);
  return saved === null ? importOldHistory(home) : parseEntries(saved);
};

export const saveHistory = (entries: HistoryEntry[]): Promise<void> =>
  storage.setItem(HISTORY_KEY, JSON.stringify(entries));

export const loadHome = (): Promise<string | null> => storage.getItem(HOME_KEY);

export const saveHome = (country: string): Promise<void> =>
  storage.setItem(HOME_KEY, country);
