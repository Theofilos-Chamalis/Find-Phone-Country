import storage from '@react-native-async-storage/async-storage';

const KEY = 'callCardTipHidden';

export const isTipHidden = async (): Promise<boolean> =>
  (await storage.getItem(KEY)) !== null;

export const saveTipHidden = (): Promise<void> => storage.setItem(KEY, 'yes');

export const forgetTipHidden = (): Promise<void> => storage.removeItem(KEY);
