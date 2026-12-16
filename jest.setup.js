jest.mock('./src/native/NativePhoneTools', () => ({
  __esModule: true,
  default: {
    getLanguage: () => 'en',
    uses24HourClock: () => true,
  },
}));
