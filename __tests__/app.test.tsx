import storage from '@react-native-async-storage/async-storage';
import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
} from '@testing-library/react-native';
import React from 'react';
import {Linking, ToastAndroid} from 'react-native';

import App from '../src/App';
import PhoneTools from '../src/native/NativePhoneTools';

const saveHistory = (...numbers: string[]) =>
  storage.setItem(
    'history',
    JSON.stringify(numbers.map(number => ({number, at: Date.now()}))),
  );

const savedNumbers = async () =>
  (
    JSON.parse((await storage.getItem('history')) ?? '[]') as {number: string}[]
  ).map(({number}) => number);

const type = (text: string) =>
  fireEvent.changeText(screen.getByLabelText('Phone number'), text);

const openWith = (text: string) =>
  jest
    .spyOn(Linking, 'getInitialURL')
    .mockResolvedValue(
      `findphonecountry://lookup?number=${encodeURIComponent(text)}`,
    );

const installChatApps = (...packages: string[]) =>
  jest.mocked(PhoneTools.findInstalled).mockReturnValueOnce(packages);

beforeEach(async () => {
  await storage.clear();
  jest.clearAllMocks();
  jest.spyOn(Linking, 'openURL').mockResolvedValue(undefined);
  jest.spyOn(Linking, 'getInitialURL').mockResolvedValue(null);
});

afterEach(() => {
  jest.useRealTimers();
});

test('shows what is known about a typed number', async () => {
  await render(<App />);
  expect(await screen.findByText(/^Who called\?/)).toBeOnTheScreen();
  await type('+390612345678');
  expect(screen.getByText('Italy')).toBeOnTheScreen();
  expect(screen.getByLabelText(/^Area: Rome/)).toBeOnTheScreen();
  expect(screen.queryByText(/^Who called\?/)).toBeNull();
});

test('reads local numbers as numbers of the phone’s country', async () => {
  await render(<App />);
  await type('2310123456');
  expect(screen.getByText('Greece')).toBeOnTheScreen();
  expect(screen.getByLabelText(/^Area: Thessaloniki/)).toBeOnTheScreen();
});

test('remembers a number after it has stayed on screen', async () => {
  await render(<App />);
  await screen.findByText(/^Who called\?/);
  jest.useFakeTimers();
  await type('+302310123456');
  await act(() => jest.advanceTimersByTime(1000));
  expect(screen.queryByText('Recent')).toBeNull();
  await act(() => jest.advanceTimersByTime(1000));
  expect(screen.getByText('Recent')).toBeOnTheScreen();
  expect(await savedNumbers()).toEqual(['+302310123456']);
});

test('opens the number another app sent', async () => {
  jest
    .spyOn(Linking, 'getInitialURL')
    .mockResolvedValue('findphonecountry://lookup?number=%2B49%2089%20123456');
  await render(<App />);
  expect(await screen.findByText('Germany')).toBeOnTheScreen();
});

test('copies a number and says so for a moment', async () => {
  await render(<App />);
  await type('+302310123456');
  jest.useFakeTimers();
  await fireEvent.press(screen.getByText('Copy'));
  expect(PhoneTools.writeClipboard).toHaveBeenCalledWith('+30 231 012 3456');
  expect(screen.getByText('Copied')).toBeOnTheScreen();
  await act(() => jest.advanceTimersByTime(2500));
  expect(screen.getByText('Copy')).toBeOnTheScreen();
});

test('opens the phone, messages and web search', async () => {
  await render(<App />);
  await type('+302310123456');
  await fireEvent.press(screen.getByText('Call'));
  await fireEvent.press(screen.getByText('Text'));
  await fireEvent.press(screen.getByText('Search'));
  expect(jest.mocked(Linking.openURL).mock.calls.flat()).toEqual([
    'tel:+302310123456',
    'sms:+302310123456',
    expect.stringContaining('https://www.google.com/search?q='),
  ]);
});

test('pastes numbers and refuses other text', async () => {
  await render(<App />);
  jest.mocked(PhoneTools.readClipboard).mockResolvedValueOnce('hello');
  await fireEvent.press(screen.getByText('Paste'));
  expect(await screen.findByText('No number found')).toBeOnTheScreen();
  jest.mocked(PhoneTools.readClipboard).mockResolvedValueOnce('+4989123456');
  await fireEvent.press(screen.getByText('Paste'));
  expect(await screen.findByText('Germany')).toBeOnTheScreen();
});

test('finds the number inside a shared message', async () => {
  openWith('Room 12, call +49 89 123456 after 18:00');
  await render(<App />);
  expect(await screen.findByText('Germany')).toBeOnTheScreen();
});

test('says so when a shared message has no number', async () => {
  openWith('See you at 5');
  await render(<App />);
  expect(await screen.findByText('No number found')).toBeOnTheScreen();
});

test('pastes and looks up from the app’s shortcut', async () => {
  jest
    .spyOn(Linking, 'getInitialURL')
    .mockResolvedValue('findphonecountry://paste');
  jest.mocked(PhoneTools.readClipboard).mockResolvedValueOnce('+4989123456');
  await render(<App />);
  expect(await screen.findByText('Germany')).toBeOnTheScreen();
});

test('opens the country codes from the app’s shortcut', async () => {
  jest
    .spyOn(Linking, 'getInitialURL')
    .mockResolvedValue('findphonecountry://codes');
  await render(<App />);
  expect(await screen.findByText('Country codes')).toBeOnTheScreen();
  await fireEvent.press(screen.getByText('Albania'));
  expect(screen.getByText('Country code')).toBeOnTheScreen();
  expect(await storage.getItem('home')).toBeNull();
});

test('looks up the chosen contact', async () => {
  jest.mocked(PhoneTools.pickContactNumber).mockResolvedValueOnce('2310123456');
  await render(<App />);
  await fireEvent.press(screen.getByText('Contacts'));
  expect(await screen.findByText('Greece')).toBeOnTheScreen();
});

test('removes one recent number, then all of them', async () => {
  await saveHistory('+302310123456', '+4989123456', '+390612345678');
  await render(<App />);
  await fireEvent.press(await screen.findByLabelText('Remove +4989123456'));
  await waitFor(async () =>
    expect(await savedNumbers()).toEqual(['+302310123456', '+390612345678']),
  );
  await fireEvent.press(screen.getByLabelText('Clear recent numbers'));
  await fireEvent.press(screen.getAllByText('Clear').at(-1)!);
  await waitFor(async () => expect(await savedNumbers()).toEqual([]));
  expect(screen.queryByText('Recent')).toBeNull();
});

test('finds and keeps another country', async () => {
  await render(<App />);
  await fireEvent.press(screen.getByLabelText('Greece. Change country'));
  await fireEvent.changeText(screen.getByLabelText('Search countries'), 'germ');
  await fireEvent.press(screen.getByText('Germany'));
  expect(screen.getByLabelText('Germany. Change country')).toBeOnTheScreen();
  expect(await storage.getItem('home')).toBe('DE');
});

test('switches between light and dark', async () => {
  await render(<App />);
  await fireEvent.press(await screen.findByLabelText('Dark mode'));
  expect(PhoneTools.setDarkMode).toHaveBeenCalledWith(true);
});

test('lists the area codes of a country', async () => {
  await render(<App />);
  await fireEvent.press(screen.getByLabelText('Greece. Change country'));
  expect(screen.queryByLabelText('Area codes of France')).toBeNull();
  await fireEvent.press(screen.getByLabelText('Area codes of Greece'));
  expect(screen.getByText('Time there')).toBeOnTheScreen();
  await fireEvent.changeText(
    screen.getByLabelText('Search area codes'),
    'thessal',
  );
  expect(screen.getByText('Thessaloniki')).toBeOnTheScreen();
  expect(screen.queryByText('Corfu')).toBeNull();
  expect(await storage.getItem('home')).toBeNull();
});

test('offers no chat without a chat app', async () => {
  await render(<App />);
  await type('+306971234567');
  expect(screen.getByText('Copy')).toBeOnTheScreen();
  expect(screen.queryByText('Chat')).toBeNull();
});

test('opens the only chat app at once', async () => {
  installChatApps('com.whatsapp');
  await render(<App />);
  await type('+306971234567');
  await fireEvent.press(screen.getByText('Chat'));
  expect(PhoneTools.openApp).toHaveBeenCalledWith(
    'com.whatsapp',
    'https://wa.me/306971234567',
  );
});

test('lets people with several chat apps choose', async () => {
  installChatApps('com.viber.voip', 'com.tencent.mm', 'com.zing.zalo');
  await render(<App />);
  await type('+306971234567');
  await fireEvent.press(screen.getByText('Chat'));
  expect(screen.getByText('Viber')).toBeOnTheScreen();
  expect(screen.queryByText('Zalo')).toBeNull();
  const toast = jest.spyOn(ToastAndroid, 'show').mockReturnValueOnce();
  await fireEvent.press(screen.getByText('WeChat'));
  expect(toast.mock.calls[0][0]).toContain('WeChat');
  expect(PhoneTools.writeClipboard).toHaveBeenCalledWith('+306971234567');
  expect(PhoneTools.openApp).toHaveBeenCalledWith('com.tencent.mm', null);
});
