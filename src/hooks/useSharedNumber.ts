import {useEffect, useEffectEvent} from 'react';
import {Linking} from 'react-native';

import {ignoreError} from '../lib/ignoreError';
import {numberFromLink} from '../lib/links';

export const useSharedNumber = (onNumber: (number: string) => void) => {
  const open = useEffectEvent((url: string | null | undefined) => {
    const number = numberFromLink(url);
    if (number) {
      onNumber(number);
    }
  });

  useEffect(() => {
    Linking.getInitialURL().then(url => open(url), ignoreError);
    const subscription = Linking.addEventListener('url', ({url}) => open(url));
    return () => subscription.remove();
  }, []);
};
