import storage from '@react-native-async-storage/async-storage';
import {fireEvent, render, screen} from '@testing-library/react-native';
import React from 'react';

import App from '../src/App';
import CallCard from '../src/CallCard';
import CallCardModule from '../src/native/NativeCallCard';

const SAVED_CONTACTS = 'Saved contacts don’t show the card';

const setStatus = (status: string) =>
  jest.mocked(CallCardModule.getStatus).mockReturnValue(status);

beforeEach(async () => {
  await storage.clear();
  jest.clearAllMocks();
  setStatus('off');
});

test('shows where a call is from', async () => {
  await render(<CallCard number="+302310123456" isUnverified={false} />);
  expect(screen.getByText('Greece')).toBeOnTheScreen();
  expect(screen.getByText('Thessaloniki · Landline')).toBeOnTheScreen();
  await fireEvent.press(screen.getByLabelText('Close'));
  expect(CallCardModule.hide).toHaveBeenCalledTimes(1);
});

test('warns about a suspicious call', async () => {
  await render(<CallCard number="+33162123456" isUnverified={false} />);
  expect(screen.getByText('Likely a sales call')).toBeOnTheScreen();
});

test('hides itself when the caller has no number', async () => {
  await render(<CallCard number="private" isUnverified={false} />);
  expect(CallCardModule.hide).toHaveBeenCalledTimes(1);
});

test('turns on from the tip, which then goes away', async () => {
  jest.mocked(CallCardModule.turnOn).mockResolvedValueOnce('on');
  await render(<App />);
  await fireEvent.press(
    await screen.findByText('See who’s calling before you answer'),
  );
  expect(screen.getByText(SAVED_CONTACTS)).toBeOnTheScreen();
  await fireEvent.press(screen.getAllByText('Turn on').at(-1)!);
  expect(await screen.findByText('It’s on')).toBeOnTheScreen();
  expect(screen.getByText(SAVED_CONTACTS)).toBeOnTheScreen();
  expect(screen.queryByLabelText('Hide this tip')).toBeNull();
  await fireEvent.press(screen.getByText('Show an example'));
  expect(CallCardModule.showExample).toHaveBeenCalledWith('+442079460958');
});

test('explains what to do when another app was chosen', async () => {
  jest.mocked(CallCardModule.turnOn).mockResolvedValueOnce('off');
  await render(<App />);
  await fireEvent.press(
    await screen.findByText('See who’s calling before you answer'),
  );
  await fireEvent.press(screen.getAllByText('Turn on').at(-1)!);
  expect(await screen.findByText(/^It’s still off/)).toBeOnTheScreen();
});

test('keeps a hidden tip hidden', async () => {
  const first = await render(<App />);
  await fireEvent.press(await screen.findByLabelText('Hide this tip'));
  await first.unmount();
  await render(<App />);
  await screen.findByText(/^Who called\?/);
  expect(screen.queryByLabelText('Hide this tip')).toBeNull();
});

test('offers nothing on phones that cannot do it', async () => {
  setStatus('unsupported');
  await render(<App />);
  await screen.findByText(/^Who called\?/);
  expect(screen.queryByLabelText('Hide this tip')).toBeNull();
  await fireEvent.press(screen.getByLabelText('About this app'));
  expect(screen.queryByText('While the phone rings')).toBeNull();
});
