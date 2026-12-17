import storage from '@react-native-async-storage/async-storage';

import {askForRating} from '../src/lib/rating';
import PhoneTools from '../src/native/NativePhoneTools';

const DAY = 86_400_000;

beforeEach(async () => {
  await storage.clear();
  jest.clearAllMocks();
  jest.useFakeTimers({now: 1_000 * DAY});
});

afterEach(() => {
  jest.useRealTimers();
});

test('asks people who keep using the app, and rarely', async () => {
  await askForRating(50);
  jest.setSystemTime(1_002 * DAY);
  await askForRating(50);
  expect(PhoneTools.askForRating).not.toHaveBeenCalled();
  jest.setSystemTime(1_004 * DAY);
  await askForRating(4);
  expect(PhoneTools.askForRating).not.toHaveBeenCalled();
  await askForRating(5);
  await askForRating(6);
  expect(PhoneTools.askForRating).toHaveBeenCalledTimes(1);
  jest.setSystemTime(1_200 * DAY);
  await askForRating(60);
  expect(PhoneTools.askForRating).toHaveBeenCalledTimes(2);
});
