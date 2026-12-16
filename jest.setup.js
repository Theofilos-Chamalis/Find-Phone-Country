jest.mock('./src/native/NativePhoneTools', () => ({
  __esModule: true,
  default: {
    getLanguage: () => 'en',
    uses24HourClock: () => true,
    getDeviceCountry: () => 'GR',
    pickContactNumber: jest.fn(),
    readClipboard: jest.fn(),
    writeClipboard: jest.fn(),
    setDarkMode: jest.fn(),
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
    openOverlaySettings: jest.fn(),
    openDefaultApps: jest.fn(),
    showExample: jest.fn(),
    hide: jest.fn(),
  },
}));
