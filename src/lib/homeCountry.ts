import storage from '@react-native-async-storage/async-storage';

import PhoneTools from '../native/NativePhoneTools';

const KEY = 'home';

export const deviceCountry = (): string | undefined =>
  PhoneTools.getDeviceCountry() || undefined;

export const loadHomeCountry = async (): Promise<string | undefined> =>
  (await storage.getItem(KEY)) ?? deviceCountry();

export const saveHomeCountry = (country: string): Promise<void> =>
  storage.setItem(KEY, country);
