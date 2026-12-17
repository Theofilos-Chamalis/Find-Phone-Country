import {useState} from 'react';
import {Linking, PermissionsAndroid} from 'react-native';

import {ignoreError} from '../lib/ignoreError';
import CallCard from '../native/NativeCallCard';
import {useOnResume} from './useOnResume';

type MissedCallsStatus = 'unsupported' | 'off' | 'blocked' | 'on';

const {PERMISSIONS, RESULTS} = PermissionsAndroid;

const readStatus = () => CallCard.getMissedCallsStatus() as MissedCallsStatus;

const turnOn = async () => {
  CallCard.setMissedCalls(true);
  if (readStatus() !== 'blocked') {
    return;
  }
  const result = await PermissionsAndroid.request(
    PERMISSIONS.POST_NOTIFICATIONS,
  );
  if (result === RESULTS.DENIED) {
    CallCard.setMissedCalls(false);
  }
};

export const useMissedCalls = () => {
  const [status, setStatus] = useState(readStatus);
  const refresh = () => setStatus(readStatus());

  useOnResume(refresh);

  const change = async () => {
    if (status === 'blocked') {
      await Linking.openSettings();
    } else if (status === 'on') {
      CallCard.setMissedCalls(false);
    } else {
      await turnOn();
    }
    refresh();
  };

  return {status, change: () => change().catch(ignoreError)};
};
