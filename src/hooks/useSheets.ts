import {useState} from 'react';

export type SheetName =
  | 'about'
  | 'callCard'
  | 'chat'
  | 'clear'
  | 'codes'
  | 'country'
  | 'settings'
  | 'silence'
  | 'silenceCountry';

export const useSheets = () => {
  const [opened, setOpened] = useState<SheetName[]>([]);
  return {
    current: opened.at(-1),
    open: (name: SheetName) => setOpened(names => [...names, name]),
    back: () => setOpened(names => names.slice(0, -1)),
    reset: (...names: SheetName[]) => setOpened(names),
  };
};
