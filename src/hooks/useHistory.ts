import {useEffect, useState} from 'react';

import {
  addEntry,
  loadHistory,
  saveHistory,
  type HistoryEntry,
} from '../lib/history';
import {loadHomeCountry} from '../lib/homeCountry';
import {ignoreError} from '../lib/ignoreError';

export const useHistory = () => {
  const [entries, setEntries] = useState<HistoryEntry[]>();

  useEffect(() => {
    loadHomeCountry()
      .then(loadHistory)
      .then(
        loaded =>
          setEntries((added = []) => added.reduceRight(addEntry, loaded)),
        () => setEntries((added = []) => added),
      );
  }, []);

  useEffect(() => {
    if (entries) {
      saveHistory(entries).catch(ignoreError);
    }
  }, [entries]);

  return {
    entries,
    remember: (number: string) =>
      setEntries((list = []) => addEntry(list, {number, at: Date.now()})),
    forget: (number: string) =>
      setEntries((list = []) => list.filter(entry => entry.number !== number)),
    forgetAll: () => setEntries([]),
  };
};
