import storage from '@react-native-async-storage/async-storage';

import PhoneTools from '../native/NativePhoneTools';

const KEY = 'rating';
const DAY = 86_400_000;
const WAIT_AT_FIRST = 3 * DAY;
const WAIT_BETWEEN = 180 * DAY;
const FEWEST_LOOKUPS = 5;

export const askForRating = async (lookups: number): Promise<void> => {
  const now = Date.now();
  const askAfter = Number(await storage.getItem(KEY));
  if (!askAfter) {
    await storage.setItem(KEY, String(now + WAIT_AT_FIRST));
  } else if (now >= askAfter && lookups >= FEWEST_LOOKUPS) {
    await storage.setItem(KEY, String(now + WAIT_BETWEEN));
    PhoneTools.askForRating();
  }
};
