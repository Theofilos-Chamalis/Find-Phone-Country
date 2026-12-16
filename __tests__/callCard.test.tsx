import storage from '@react-native-async-storage/async-storage';
import {fireEvent, render, screen} from '@testing-library/react-native';
import React from 'react';
import {Linking, PermissionsAndroid} from 'react-native';

import App from '../src/App';
import CallCard from '../src/CallCard';
import CallCardModule from '../src/native/NativeCallCard';

const CONTACT_CALLS = /^Include saved contacts/;

const contactCalls = () => screen.getByRole('switch', {name: CONTACT_CALLS});

const answerRequest = (
  answer: Awaited<ReturnType<typeof PermissionsAndroid.request>>,
) => jest.spyOn(PermissionsAndroid, 'request').mockResolvedValueOnce(answer);

const openReadySheet = async () => {
  setStatus('on');
  await render(<App />);
  await fireEvent.press(screen.getByLabelText('About this app'));
  await fireEvent.press(screen.getByText('Show on calls'));
};

const setStatus = (status: string) =>
  jest.mocked(CallCardModule.getStatus).mockReturnValue(status);

beforeEach(async () => {
  await storage.clear();
  jest.clearAllMocks();
  setStatus('off');
  jest.mocked(CallCardModule.canSeeContacts).mockReturnValue(false);
  jest.spyOn(Linking, 'openSettings').mockResolvedValue();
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
  expect(screen.getByText('Likely sales call')).toBeOnTheScreen();
});

test('hides itself when the caller has no number', async () => {
  await render(<CallCard number="private" isUnverified={false} />);
  expect(CallCardModule.hide).toHaveBeenCalledTimes(1);
});

test('turns on from the tip, which then goes away', async () => {
  jest.mocked(CallCardModule.turnOn).mockResolvedValueOnce('on');
  await render(<App />);
  await fireEvent.press(
    await screen.findByText('See where calls come from'),
  );
  await fireEvent.press(screen.getAllByText('Turn on').at(-1)!);
  expect(await screen.findByText('Ready for calls')).toBeOnTheScreen();
  expect(contactCalls()).not.toBeChecked();
  expect(screen.queryByLabelText('Hide tip')).toBeNull();
  await fireEvent.press(screen.getByText('Try it'));
  expect(CallCardModule.showExample).toHaveBeenCalledWith('+442079460958');
});

test('explains what to do when another app was chosen', async () => {
  jest.mocked(CallCardModule.turnOn).mockResolvedValueOnce('off');
  await render(<App />);
  await fireEvent.press(
    await screen.findByText('See where calls come from'),
  );
  await fireEvent.press(screen.getAllByText('Turn on').at(-1)!);
  expect(await screen.findByText(/^Still off/)).toBeOnTheScreen();
});

test('keeps a hidden tip hidden', async () => {
  const first = await render(<App />);
  await fireEvent.press(await screen.findByLabelText('Hide tip'));
  await first.unmount();
  await render(<App />);
  await screen.findByText(/^Who called\?/);
  expect(screen.queryByLabelText('Hide tip')).toBeNull();
});

test('offers nothing on phones that cannot do it', async () => {
  setStatus('unsupported');
  await render(<App />);
  await screen.findByText(/^Who called\?/);
  expect(screen.queryByLabelText('Hide tip')).toBeNull();
  await fireEvent.press(screen.getByLabelText('About this app'));
  expect(screen.queryByText('Show on calls')).toBeNull();
});

test('includes saved contacts once Android allows it', async () => {
  const request = answerRequest('granted');
  await openReadySheet();
  expect(contactCalls()).not.toBeChecked();
  await fireEvent.press(contactCalls());
  expect(request).toHaveBeenCalledWith('android.permission.READ_CONTACTS');
  expect(contactCalls()).toBeChecked();
});

test('leaves saved contacts out when the request is declined', async () => {
  answerRequest('denied');
  await openReadySheet();
  await fireEvent.press(contactCalls());
  expect(contactCalls()).not.toBeChecked();
  expect(Linking.openSettings).not.toHaveBeenCalled();
});

test('points to the settings when Android no longer asks', async () => {
  answerRequest('never_ask_again');
  await openReadySheet();
  await fireEvent.press(contactCalls());
  expect(screen.getByText(/Tap, then allow Contacts/)).toBeOnTheScreen();
  expect(Linking.openSettings).not.toHaveBeenCalled();
  await fireEvent.press(contactCalls());
  expect(Linking.openSettings).toHaveBeenCalledTimes(1);
});

test('turns saved contacts off in the settings', async () => {
  jest.mocked(CallCardModule.canSeeContacts).mockReturnValue(true);
  await openReadySheet();
  expect(contactCalls()).toBeChecked();
  await fireEvent.press(contactCalls());
  expect(Linking.openSettings).toHaveBeenCalledTimes(1);
});
