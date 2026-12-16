import {useState} from 'react';
import {Linking, PermissionsAndroid} from 'react-native';

import {ignoreError} from '../lib/ignoreError';
import CallCard from '../native/NativeCallCard';
import {useOnResume} from './useOnResume';

export type ContactCallsStatus = 'off' | 'blocked' | 'on';

const {PERMISSIONS, RESULTS} = PermissionsAndroid;

const readStatus = (
  isAllowed: boolean,
  isBlocked: boolean,
): ContactCallsStatus => {
  if (isAllowed) {
    return 'on';
  }
  return isBlocked ? 'blocked' : 'off';
};

export const useContactCalls = () => {
  const [isAllowed, setIsAllowed] = useState(() => CallCard.canSeeContacts());
  const [isBlocked, setIsBlocked] = useState(false);

  useOnResume(() => setIsAllowed(CallCard.canSeeContacts()));

  const ask = async () => {
    const result = await PermissionsAndroid.request(PERMISSIONS.READ_CONTACTS);
    setIsAllowed(result === RESULTS.GRANTED);
    setIsBlocked(result === RESULTS.NEVER_ASK_AGAIN);
  };

  return {
    status: readStatus(isAllowed, isBlocked),
    change: () =>
      (isAllowed || isBlocked ? Linking.openSettings() : ask()).catch(
        ignoreError,
      ),
  };
};
