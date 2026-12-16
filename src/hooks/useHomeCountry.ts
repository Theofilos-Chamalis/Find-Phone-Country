import {useEffect, useState} from 'react';

import {
  deviceCountry,
  loadHomeCountry,
  saveHomeCountry,
} from '../lib/homeCountry';
import {ignoreError} from '../lib/ignoreError';

export const useHomeCountry = () => {
  const [home, setHome] = useState(deviceCountry);

  useEffect(() => {
    loadHomeCountry().then(setHome, ignoreError);
  }, []);

  const chooseHome = (id: string) => {
    setHome(id);
    saveHomeCountry(id).catch(ignoreError);
  };

  return [home, chooseHome] as const;
};
