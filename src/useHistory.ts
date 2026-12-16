import { useCallback, useEffect, useState } from 'react';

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
    (async () => {
      const savedHome = await loadHome();
      if (savedHome) {
        setHome(savedHome);
      }
      const loaded = await loadHistory(
        savedHome ?? PhoneTools.getDeviceCountry(),
      );
      setEntries(added => (added ?? []).reduceRight(addEntry, loaded));
    })().catch(() => setEntries(added => added ?? []));
  }, []);

  const update = useCallback(
    (change: (entries: HistoryEntry[]) => HistoryEntry[]) => {
      setEntries(current => change(current ?? []));
    },
    [],
  );

  useEffect(() => {
    if (entries) {
      saveHistory(entries).catch(ignore);
    }
  }, [entries]);

  return {
    home,
    entries: entries ?? [],
    chooseHome: useCallback((id: string) => {
      setHome(id);
      saveHome(id).catch(ignore);
    }, []),
    remember: useCallback(
      (number: string) =>
        update(list => addEntry(list, { number, at: Date.now() })),
      [update],
    ),
    forget: useCallback(
      (number: string) =>
        update(list => list.filter(entry => entry.number !== number)),
      [update],
    ),
    forgetAll: useCallback(() => update(() => []), [update]),
  };
};
