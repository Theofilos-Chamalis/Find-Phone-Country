import {useEffect, useState} from 'react';

import {forgetTipHidden, isTipHidden, saveTipHidden} from '../lib/callCardTip';
import {ignoreError} from '../lib/ignoreError';
import CallCard from '../native/NativeCallCard';
import {useOnResume} from './useOnResume';

export type CallCardStatus = 'unsupported' | 'off' | 'blocked' | 'on';

const readStatus = () => CallCard.getStatus() as CallCardStatus;

export const useCallCard = () => {
  const [status, setStatus] = useState(readStatus);
  const [tipHidden, setTipHidden] = useState(true);

  useEffect(() => {
    isTipHidden().then(setTipHidden, ignoreError);
  }, []);
  useOnResume(() => setStatus(readStatus()));

  return {
    status,
    showTip: (status === 'off' || status === 'blocked') && !tipHidden,
    turnOn: async () => {
      const next = (await CallCard.turnOn()) as CallCardStatus;
      setStatus(next);
      if (next === 'blocked') {
        setTipHidden(false);
        forgetTipHidden().catch(ignoreError);
      }
      return next;
    },
    hideTip: () => {
      setTipHidden(true);
      saveTipHidden().catch(ignoreError);
    },
  };
};
