import {useState} from 'react';

import {chatAppsFor, findInstalledChatApps} from '../lib/chatApps';
import type {Lookup} from '../lib/lookup';
import {useOnResume} from './useOnResume';

export const useChatApps = (result: Lookup | undefined) => {
  const [installed, setInstalled] = useState(findInstalledChatApps);

  useOnResume(() => setInstalled(findInstalledChatApps()));

  return result?.status === 'valid' ? chatAppsFor(result, installed) : [];
};
