import storage from '@react-native-async-storage/async-storage';
import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
} from '@testing-library/react-native';
import React from 'react';
import {Linking} from 'react-native';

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
  await fireEvent.press(screen.getByText('Message'));
  await fireEvent.press(screen.getByText('Search'));
  expect(jest.mocked(Linking.openURL).mock.calls.flat()).toEqual([
    'tel:+302310123456',
    'sms:+302310123456',
    expect.stringContaining('https://www.google.com/search?q='),
  ]);
});

test('pastes numbers and refuses other text', async () => {
  await render(<App />);
  jest.mocked(PhoneTools.readClipboard).mockReturnValueOnce('hello');
  await fireEvent.press(screen.getByText('Paste'));
  expect(
    screen.getByText('There’s no phone number to paste'),
  ).toBeOnTheScreen();
  jest.mocked(PhoneTools.readClipboard).mockReturnValueOnce('+4989123456');
  await fireEvent.press(screen.getByText('Paste'));
  expect(screen.getByText('Germany')).toBeOnTheScreen();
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
  await fireEvent.press(
    await screen.findByLabelText('Remove +4989123456 from recent'),
  );
  expect(await savedNumbers()).toEqual(['+302310123456', '+390612345678']);
  await fireEvent.press(screen.getByLabelText('Clear recent numbers'));
  await fireEvent.press(screen.getAllByText('Clear').at(-1)!);
  await waitFor(async () => expect(await savedNumbers()).toEqual([]));
  expect(screen.queryByText('Recent')).toBeNull();
});

test('finds and keeps another country', async () => {
  await render(<App />);
  await fireEvent.press(screen.getByLabelText('Country: Greece. Change'));
  await fireEvent.changeText(screen.getByLabelText('Search countries'), 'germ');
  await fireEvent.press(screen.getByText('Germany'));
  expect(screen.getByLabelText('Country: Germany. Change')).toBeOnTheScreen();
  expect(await storage.getItem('home')).toBe('DE');
});

test('switches between light and dark', async () => {
  await render(<App />);
  await fireEvent.press(await screen.findByLabelText('Switch to dark mode'));
  expect(PhoneTools.setDarkMode).toHaveBeenCalledWith(true);
});
