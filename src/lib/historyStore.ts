import {
  addCall,
  addLookup,
  loadHistory,
  saveHistory,
  type HistoryEntry,
  type IncomingCall,
} from './history';
import {loadHomeCountry} from './homeCountry';
import {ignoreError} from './ignoreError';

type Change = (entries: HistoryEntry[]) => HistoryEntry[];

const listeners = new Set<() => void>();
let entries: HistoryEntry[] | undefined;
let loading: Promise<void> | undefined;

const set = (next: HistoryEntry[] | undefined) => {
  entries = next;
  listeners.forEach(listener => listener());
};

const load = () => {
  loading ??= loadHomeCountry()
    .then(loadHistory)
    .then(set, () => set([]));
  return loading;
};

const unload = () => {
  entries = undefined;
  loading = undefined;
};

const change = async (apply: Change) => {
  if (!entries) {
    await load();
  }
  const next = apply(entries ?? []);
  set(next);
  await saveHistory(next).catch(ignoreError);
};

export const getHistory = () => entries;

export const subscribeToHistory = (listener: () => void) => {
  listeners.add(listener);
  load();
  return () => {
    listeners.delete(listener);
    if (!listeners.size) {
      unload();
    }
  };
};

export const rememberLookup = (number: string) =>
  change(list => addLookup(list, number, Date.now()));

export const rememberCall = (call: IncomingCall) =>
  change(list => addCall(list, call, Date.now()));

export const forget = (number: string) =>
  change(list => list.filter(entry => entry.number !== number));

export const forgetAll = () => change(() => []);
