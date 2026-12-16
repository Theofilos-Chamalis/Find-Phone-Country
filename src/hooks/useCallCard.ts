import {useEffect, useState} from 'react';
import {AppState} from 'react-native';

import {isTipHidden, saveTipHidden} from '../lib/callCardTip';
import {ignoreError} from '../lib/ignoreError';
import CallCard from '../native/NativeCallCard';

export type CallCardStatus = 'unsupported' | 'off' | 'blocked' | 'on';

const readStatus = () => CallCard.getStatus() as CallCardStatus;

export const useCallCard = () => {
  const [status, setStatus] = useState(readStatus);
  const [tipHidden, setTipHidden] = useState(true);

  useEffect(() => {
    isTipHidden().then(setTipHidden, ignoreError);
    const subscription = AppState.addEventListener('change', state => {
      if (state === 'active') {
        setStatus(readStatus());
      }
    });
    return () => subscription.remove();
  }, []);

  return {
    status,
    showTip: status === 'off' && !tipHidden,
    turnOn: async () => {
      const next = (await CallCard.turnOn()) as CallCardStatus;
      setStatus(next);
      return next;
    },
    hideTip: () => {
      setTipHidden(true);
      saveTipHidden().catch(ignoreError);
    },
  };
};
