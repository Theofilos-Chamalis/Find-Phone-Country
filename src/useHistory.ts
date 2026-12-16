import {useEffect, useState} from 'react';

import {
  addEntry,
  loadHistory,
  loadHome,
  saveHistory,
  saveHome,
  type HistoryEntry,
} from './lib/history';
import PhoneTools from './native/NativePhoneTools';

const ignore = () => undefined;

export const useHistory = () => {
  const [home, setHome] = useState(
    () => PhoneTools.getDeviceCountry() || undefined,
  );
  const [entries, setEntries] = useState<HistoryEntry[]>();

  useEffect(() => {
    const load = async () => {
      const savedHome = await loadHome();
      if (savedHome) {
        setHome(savedHome);
      }
      const loaded = await loadHistory(
        savedHome ?? PhoneTools.getDeviceCountry(),
      );
      setEntries(added => (added ?? []).reduceRight(addEntry, loaded));
    };
    load().catch(() => setEntries(added => added ?? []));
  }, []);

  useEffect(() => {
    if (entries) {
      saveHistory(entries).catch(ignore);
    }
  }, [entries]);

  return {
    home,
    entries: entries ?? [],
    chooseHome: (id: string) => {
      setHome(id);
      saveHome(id).catch(ignore);
    },
    remember: (number: string) =>
      setEntries(list => addEntry(list ?? [], {number, at: Date.now()})),
    forget: (number: string) =>
      setEntries(list => (list ?? []).filter(entry => entry.number !== number)),
    forgetAll: () => setEntries([]),
  };
};
