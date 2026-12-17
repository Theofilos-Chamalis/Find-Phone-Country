import {useEffect, useEffectEvent} from 'react';
import {Linking} from 'react-native';

import {ignoreError} from '../lib/ignoreError';
import {readAppLink, type AppLink} from '../lib/links';

export const useAppLink = (onLink: (link: AppLink) => void) => {
  const open = useEffectEvent((url: string | null | undefined) => {
    const link = readAppLink(url);
    if (link) {
      onLink(link);
    }
  });

  useEffect(() => {
    Linking.getInitialURL().then(url => open(url), ignoreError);
    const subscription = Linking.addEventListener('url', ({url}) => open(url));
    return () => subscription.remove();
  }, []);
};
