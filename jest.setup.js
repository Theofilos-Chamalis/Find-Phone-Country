jest.mock('./src/native/NativePhoneTools', () => ({
  __esModule: true,
  default: {
    getLanguage: () => 'en',
    uses24HourClock: () => true,
    getDeviceCountry: () => 'GR',
    pickContactNumber: jest.fn(),
    readClipboard: jest.fn(async () => ''),
    writeClipboard: jest.fn(),
    setDarkMode: jest.fn(),
    findInstalled: jest.fn(() => []),
    openApp: jest.fn(() => true),
    askForRating: jest.fn(),
  },
}));

jest.mock('@react-native-async-storage/async-storage', () => {
  const data = new Map();
  return {
    __esModule: true,
    default: {
      getItem: async key => data.get(key) ?? null,
      setItem: async (key, value) => {
        data.set(key, value);
      },
      getAllKeys: async () => [...data.keys()],
      getMany: async keys =>
        Object.fromEntries(keys.map(key => [key, data.get(key) ?? null])),
      removeItem: async key => {
        data.delete(key);
      },
      removeMany: async keys => keys.forEach(key => data.delete(key)),
      clear: async () => data.clear(),
    },
  };
});

jest.mock(
  'react-native-safe-area-context',
  () => require('react-native-safe-area-context/jest/mock').default,
);

jest.mock('./src/native/NativeCallCard', () => ({
  __esModule: true,
  default: {
    getStatus: jest.fn(() => 'off'),
    turnOn: jest.fn(),
    canSeeContacts: jest.fn(() => false),
    getMissedCallsStatus: jest.fn(() => 'off'),
    setMissedCalls: jest.fn(),
    describeCall: jest.fn(),
    getSilenceRules: jest.fn(() => ''),
    setSilenceRules: jest.fn(),
    screenCall: jest.fn(async () => 'ringing'),
    openOverlaySettings: jest.fn(),
    openNotificationSettings: jest.fn(),
    openDefaultApps: jest.fn(),
    showExample: jest.fn(),
    hide: jest.fn(),
  },
}));
