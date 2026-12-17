import {useSyncExternalStore} from 'react';

import {getHistory, subscribeToHistory} from '../lib/historyStore';

export const useHistory = () =>
  useSyncExternalStore(subscribeToHistory, getHistory);
